export interface PyodideState {
  status: 'idle' | 'loading_pyodide' | 'loading_pandas' | 'loading_packages' | 'ready' | 'error';
  error: string | null;
  loadingMessage?: string;
}

const utf8Decoder = new TextDecoder("utf-8");

/**
 * Robustly decodes any stdout/stderr chunk from Pyodide into a textual UTF-8 string.
 * Prevents raw Uint8Array / number array byte representations (e.g. 104, 120, 15)
 * from being converted via default Object.prototype.toString().
 */
export function decodePythonOutput(chunk: any): string {
  if (chunk === null || chunk === undefined) return "";
  if (typeof chunk === "string") return chunk;
  if (chunk instanceof Uint8Array || (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView(chunk))) {
    return utf8Decoder.decode(chunk);
  }
  if (Array.isArray(chunk)) {
    if (chunk.length > 0 && typeof chunk[0] === "number") {
      return utf8Decoder.decode(new Uint8Array(chunk));
    }
    return chunk.map(item => decodePythonOutput(item)).join("");
  }
  if (typeof chunk === "object" && chunk.buffer instanceof ArrayBuffer) {
    return utf8Decoder.decode(new Uint8Array(chunk.buffer));
  }
  return String(chunk);
}

/**
 * Formats a Pyodide evaluation result into a displayable string or null.
 */
export function formatPyodideResult(result: any): string | null {
  if (result === undefined || result === null) return null;
  if (typeof result === "object") {
    if (result.type === "NoneType") {
      try { result.destroy?.(); } catch {}
      return null;
    }
    try {
      const str = result.toString();
      try { result.destroy?.(); } catch {}
      if (str === "None" || str === "[object PyProxy]" || str === "[object Object]") {
        return null;
      }
      return str;
    } catch {
      try { result.destroy?.(); } catch {}
      return null;
    }
  }
  return String(result);
}

export interface PythonExecutionResult {
  stdout: string;
  stderr: string;
  result: string | null;
  formattedOutput: string;
  hasOutput: boolean;
}

export interface LibraryStatus {
  name: string;
  importName: string;
  category: 'core' | 'visualization' | 'ml' | 'utility';
  version: string;
  status: 'Ready' | 'Loading...' | 'Not Loaded' | 'Error';
  description: string;
  beginnerExplanation: string;
  commonUseCases: string[];
  exampleCode: string;
  documentationShortcut: string;
  isBuiltIn: boolean;
}

export const SUPPORTED_LIBRARIES: LibraryStatus[] = [
  {
    name: "Pandas",
    importName: "pandas",
    category: "core",
    version: "2.2.2",
    status: "Not Loaded",
    description: "Flexible, high-performance data structures and data analysis tools.",
    beginnerExplanation: "Think of Pandas as Excel for code. It introduces 'DataFrames' which represent tables with rows and columns, allowing you to filter, sort, and analyze datasets with ease.",
    commonUseCases: ["Reading CSV/Excel files", "Cleaning missing values", "Filtering and sorting rows", "Groupby aggregations"],
    exampleCode: "import pandas as pd\n\n# Create a simple DataFrame\ndata = {'Name': ['Alice', 'Bob'], 'Age': [25, 30]}\ndf = pd.DataFrame(data)\nprint(df.head())",
    documentationShortcut: "https://pandas.pydata.org/docs/",
    isBuiltIn: false
  },
  {
    name: "NumPy",
    importName: "numpy",
    category: "core",
    version: "1.26.4",
    status: "Not Loaded",
    description: "Fundamental package for scientific computing with Python.",
    beginnerExplanation: "NumPy provides powerful multi-dimensional arrays and mathematical functions to perform operations on large sets of numbers very quickly.",
    commonUseCases: ["Creating arrays and matrices", "Vectorized math operations", "Random number generation", "Linear algebra"],
    exampleCode: "import numpy as np\n\n# Create a 1D array\narr = np.array([1, 2, 3, 4, 5])\nprint('Array:', arr)\nprint('Mean:', np.mean(arr))",
    documentationShortcut: "https://numpy.org/doc/stable/",
    isBuiltIn: false
  },
  {
    name: "Matplotlib",
    importName: "matplotlib",
    category: "core",
    version: "3.8.4",
    status: "Not Loaded",
    description: "Comprehensive library for creating static, animated, and interactive visualizations.",
    beginnerExplanation: "Matplotlib is Python's canvas. It allows you to draw line charts, bar plots, scatter plots, and histograms with custom colors, labels, and axes.",
    commonUseCases: ["Plotting line graphs", "Creating bar charts", "Visualizing numerical distributions", "Exporting plot figures"],
    exampleCode: "import matplotlib.pyplot as plt\n\n# Create a simple line plot\nplt.plot([1, 2, 3], [4, 5, 6])\nplt.title('Simple Line Plot')\nplt.show()",
    documentationShortcut: "https://matplotlib.org/stable/contents.html",
    isBuiltIn: false
  },
  {
    name: "Seaborn",
    importName: "seaborn",
    category: "visualization",
    version: "0.13.2",
    status: "Not Loaded",
    description: "Statistical data visualization library based on Matplotlib.",
    beginnerExplanation: "Seaborn is a high-level wrapper around Matplotlib that makes statistical plots look modern and professional with single-line commands.",
    commonUseCases: ["Violin and box plots", "Heatmaps for correlation matrices", "Statistical regression plots", "Facet grids"],
    exampleCode: "import seaborn as sns\nimport matplotlib.pyplot as plt\n\n# Set Seaborn style and plot\nsns.set_theme()\nsns.barplot(x=['A', 'B'], y=[4, 7])\nplt.show()",
    documentationShortcut: "https://seaborn.pydata.org/",
    isBuiltIn: false
  },
  {
    name: "Plotly",
    importName: "plotly",
    category: "visualization",
    version: "5.22.0",
    status: "Not Loaded",
    description: "Interactive, open-source plotting library.",
    beginnerExplanation: "Plotly lets you build charts that users can hover over, zoom into, and toggle values dynamically. Excellent for data analysis and dashboards.",
    commonUseCases: ["Interactive scatter plots", "Interactive choropleth maps", "3D surface graphs", "Dynamic dashboards"],
    exampleCode: "import plotly.express as px\n\n# Create interactive scatter\nfig = px.scatter(x=[1, 2, 3], y=[10, 20, 15])\n# print(fig) to see raw JSON representation",
    documentationShortcut: "https://plotly.com/python/",
    isBuiltIn: false
  },
  {
    name: "Scikit-learn",
    importName: "sklearn",
    category: "ml",
    version: "1.4.2",
    status: "Not Loaded",
    description: "Simple and efficient tools for predictive data analysis and machine learning.",
    beginnerExplanation: "Scikit-learn is Python's toolbox for predictive AI. It lets you train machine learning models like linear regression, decision trees, or clustering algorithms in just a few lines of code.",
    commonUseCases: ["Linear & Logistic Regression", "Random Forest classifiers", "K-Means clustering", "Data preprocessing and scaling"],
    exampleCode: "from sklearn.linear_model import LinearRegression\nimport numpy as np\n\n# Fit a basic line\nX = np.array([[1], [2], [3]])\ny = np.array([2, 4, 6])\nmodel = LinearRegression().fit(X, y)\nprint('Prediction for 4:', model.predict([[4]]))\n",
    documentationShortcut: "https://scikit-learn.org/stable/",
    isBuiltIn: false
  },
  {
    name: "OpenPyXL",
    importName: "openpyxl",
    category: "utility",
    version: "3.1.2",
    status: "Not Loaded",
    description: "A library to read/write Excel 2010 xlsx/xlsm/xltx/xltm files.",
    beginnerExplanation: "OpenPyXL allows Python to directly open, edit, create, and save .xlsx spreadsheets without needing Microsoft Excel installed.",
    commonUseCases: ["Reading Excel data row-by-row", "Creating styled Excel sheets", "Automating repetitive Excel reports", "Adding formulas programmatically"],
    exampleCode: "from openpyxl import Workbook\n\n# Write a new workbook\nwb = Workbook()\nws = wb.active\nws['A1'] = 'DataStride'\nwb.save('demo.xlsx')",
    documentationShortcut: "https://openpyxl.readthedocs.io/en/stable/",
    isBuiltIn: false
  },
  {
    name: "Math",
    importName: "math",
    category: "utility",
    version: "Built-in",
    status: "Ready",
    description: "Mathematical functions defined by the C standard.",
    beginnerExplanation: "The math library provides basic mathematical functions such as square roots, trigonometry, factorials, and constants like Pi.",
    commonUseCases: ["Calculating square roots (sqrt)", "Using Pi and Euler constants", "Trigonometric calculations", "Rounding & floor operations"],
    exampleCode: "import math\n\nprint('Pi:', math.pi)\nprint('Square root of 64:', math.sqrt(64))",
    documentationShortcut: "https://docs.python.org/3/library/math.html",
    isBuiltIn: true
  },
  {
    name: "Random",
    importName: "random",
    category: "utility",
    version: "Built-in",
    status: "Ready",
    description: "Generate pseudo-random numbers, shuffle sequences, and select random choices.",
    beginnerExplanation: "The random library helps you generate random numbers, shuffle lists, roll dice, or pick random items from a collection.",
    commonUseCases: ["Generating random integers", "Selecting a random item from a list", "Shuffling list items in-place", "Simulating probability"],
    exampleCode: "import random\n\n# Roll a dice\nprint('Dice Roll:', random.randint(1, 6))\n# Choose random greeting\nprint('Greeting:', random.choice(['Hi', 'Hello']))",
    documentationShortcut: "https://docs.python.org/3/library/random.html",
    isBuiltIn: true
  },
  {
    name: "Statistics",
    importName: "statistics",
    category: "utility",
    version: "Built-in",
    status: "Ready",
    description: "Mathematical statistics functions for calculating average, median, variance.",
    beginnerExplanation: "The statistics library provides direct functions for common mathematical statistics metrics such as mean, median, mode, and standard deviation without needing heavy packages.",
    commonUseCases: ["Calculating mean and median", "Finding variance and standard deviation", "Aggregating simple numeric lists"],
    exampleCode: "import statistics\n\ndata = [1, 2, 2, 3, 3, 3, 4]\nprint('Mean:', statistics.mean(data))\nprint('Mode:', statistics.mode(data))",
    documentationShortcut: "https://docs.python.org/3/library/statistics.html",
    isBuiltIn: true
  },
  {
    name: "Datetime",
    importName: "datetime",
    category: "utility",
    version: "Built-in",
    status: "Ready",
    description: "Basic date and time types for parsing and formatting.",
    beginnerExplanation: "The datetime library allows you to work with dates, times, and intervals (time deltas) to track durations, calculate age, or parse dates.",
    commonUseCases: ["Getting the current timestamp", "Calculating the difference between dates", "Formatting date strings", "Adding/subtracting days"],
    exampleCode: "from datetime import datetime, timedelta\n\nnow = datetime.now()\nprint('Now:', now)\nprint('In 5 days:', now + timedelta(days=5))",
    documentationShortcut: "https://docs.python.org/3/library/datetime.html",
    isBuiltIn: true
  }
];

let listeners: (() => void)[] = [];

export function subscribeToLibraryChanges(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
}

function notifyLibraryChanges() {
  listeners.forEach(l => l());
}

export function updateLibStatus(importName: string, status: 'Ready' | 'Loading...' | 'Not Loaded' | 'Error') {
  const lib = SUPPORTED_LIBRARIES.find(l => l.importName === importName);
  if (lib) {
    lib.status = status;
    notifyLibraryChanges();
  }
}

export function updateLibVersion(importName: string, version: string) {
  const lib = SUPPORTED_LIBRARIES.find(l => l.importName === importName);
  if (lib) {
    lib.version = version;
    notifyLibraryChanges();
  }
}

export async function ensureImportedPackagesLoaded(pyodide: any, code: string): Promise<void> {
  const getImportedPackages = (sourceCode: string): string[] => {
    const imports: string[] = [];
    const lines = sourceCode.split('\n');
    const importRegex = /^\s*(?:import|from)\s+([a-zA-Z0-9_]+)/;
    
    for (const line of lines) {
      const match = line.match(importRegex);
      if (match) {
        imports.push(match[1]);
      }
      
      const inlineImportMatch = line.match(/^\s*import\s+([a-zA-Z0-9_,\s]+)(?:as\s+[a-zA-Z0-9_]+)?/);
      if (inlineImportMatch && !line.includes('from')) {
        const pkgs = inlineImportMatch[1].split(',').map(p => p.trim().split(/\s+/)[0]);
        for (const p of pkgs) {
          if (p && !imports.includes(p)) {
            imports.push(p);
          }
        }
      }
    }
    return Array.from(new Set(imports));
  };

  const imported = getImportedPackages(code);
  const packageMap: Record<string, { pyName: string; useMicropip: boolean }> = {
    'pandas': { pyName: 'pandas', useMicropip: false },
    'numpy': { pyName: 'numpy', useMicropip: false },
    'matplotlib': { pyName: 'matplotlib', useMicropip: false },
    'seaborn': { pyName: 'seaborn', useMicropip: true },
    'plotly': { pyName: 'plotly', useMicropip: true },
    'sklearn': { pyName: 'scikit-learn', useMicropip: false },
    'openpyxl': { pyName: 'openpyxl', useMicropip: true }
  };

  for (const pkg of imported) {
    const config = packageMap[pkg];
    if (config) {
      try {
        const currentStatus = SUPPORTED_LIBRARIES.find(l => l.importName === pkg)?.status;
        if (currentStatus !== 'Ready' && currentStatus !== 'Loading...') {
          updateLibStatus(pkg, 'Loading...');
          if (config.useMicropip) {
            await pyodide.loadPackage('micropip');
            await pyodide.runPythonAsync(`import micropip; await micropip.install('${config.pyName}')`);
          } else {
            await pyodide.loadPackage(config.pyName);
          }
          updateLibStatus(pkg, 'Ready');
        }
      } catch (err) {
        console.warn("Transparent lazy load failed for:", pkg, err);
        updateLibStatus(pkg, 'Error');
      }
    }
  }
}

let pyodidePromise: Promise<any> | null = null;
let pyodideStateListeners: ((state: PyodideState) => void)[] = [];
let currentPyodideState: PyodideState = { status: 'idle', error: null };

function notifyPyodideState(state: PyodideState) {
  currentPyodideState = state;
  pyodideStateListeners.forEach(listener => {
    try {
      listener(state);
    } catch (e) {
      console.warn("Pyodide state listener error:", e);
    }
  });
}

export function subscribeToPyodideState(listener: (state: PyodideState) => void) {
  pyodideStateListeners.push(listener);
  // Send current state immediately upon subscription
  listener(currentPyodideState);
  return () => {
    pyodideStateListeners = pyodideStateListeners.filter(l => l !== listener);
  };
}

export function getPyodideState(): PyodideState {
  return currentPyodideState;
}

export async function initPyodide(onStateChange?: (state: PyodideState) => void): Promise<any> {
  if (onStateChange) {
    subscribeToPyodideState(onStateChange);
  }

  if (pyodidePromise) {
    return pyodidePromise;
  }

  pyodidePromise = (async () => {
    try {
      notifyPyodideState({
        status: 'loading_pyodide',
        error: null,
        loadingMessage: 'Initializing WebAssembly Python kernel...'
      });

      // Ensure Pyodide CDN script is loaded
      if (typeof (window as any).loadPyodide === 'undefined') {
        let attempts = 0;
        while (typeof (window as any).loadPyodide === 'undefined' && attempts < 20) {
          await new Promise(r => setTimeout(r, 100));
          attempts++;
        }
      }

      if (typeof (window as any).loadPyodide === 'undefined') {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';
          script.onload = () => resolve(true);
          script.onerror = () => reject(new Error('Pyodide script failed to load from CDN.'));
          document.head.appendChild(script);
        });
      }

      // Initialize Pyodide kernel
      const pyodide = await (window as any).loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
      });

      notifyPyodideState({
        status: 'loading_packages',
        error: null,
        loadingMessage: 'Pre-loading core data science libraries (numpy, pandas, matplotlib, scipy, scikit-learn, micropip)...'
      });

      // Set library explorer statuses
      const allPackageKeys = ["numpy", "pandas", "matplotlib", "seaborn", "scipy", "sklearn", "micropip", "openpyxl", "plotly"];
      allPackageKeys.forEach(k => updateLibStatus(k, 'Loading...'));

      // Requirement 1: Load packages using pyodide.loadPackage()
      // numpy, pandas, matplotlib, scipy, scikit-learn, micropip
      const builtInPackages = ['numpy', 'pandas', 'matplotlib', 'scipy', 'scikit-learn', 'micropip'];
      try {
        await pyodide.loadPackage(builtInPackages);
        builtInPackages.forEach(pkg => {
          const key = pkg === 'scikit-learn' ? 'sklearn' : pkg;
          updateLibStatus(key, 'Ready');
        });
      } catch (err: any) {
        console.error('Failed to load required Pyodide packages:', err);
        throw new Error(`Failed to load core packages (numpy, pandas, matplotlib, scipy, scikit-learn, micropip): ${err.message || err}`);
      }

      // Load Seaborn
      notifyPyodideState({
        status: 'loading_packages',
        error: null,
        loadingMessage: 'Pre-loading Seaborn visualization library...'
      });
      try {
        try {
          await pyodide.loadPackage('seaborn');
        } catch {
          await pyodide.runPythonAsync(`import micropip; await micropip.install('seaborn')`);
        }
        updateLibStatus('seaborn', 'Ready');
      } catch (err: any) {
        console.error('Failed to load seaborn package:', err);
        throw new Error(`Failed to load seaborn package: ${err.message || err}`);
      }

      // Pre-load OpenPyXL and Plotly for Excel spreadsheets & interactive charts
      notifyPyodideState({
        status: 'loading_packages',
        error: null,
        loadingMessage: 'Pre-loading spreadsheet and interactive chart utilities (openpyxl, plotly)...'
      });
      try {
        try {
          await pyodide.loadPackage(['openpyxl', 'plotly']);
        } catch {
          await pyodide.runPythonAsync(`import micropip; await micropip.install('openpyxl'); await micropip.install('plotly')`);
        }
        updateLibStatus('openpyxl', 'Ready');
        updateLibStatus('plotly', 'Ready');
      } catch (err) {
        console.warn('Non-critical package load warning (openpyxl/plotly):', err);
      }

      // Query version strings for UI inspection
      try {
        const pdVer = await pyodide.runPythonAsync("import pandas as pd; pd.__version__");
        const npVer = await pyodide.runPythonAsync("import numpy as np; np.__version__");
        const mplVer = await pyodide.runPythonAsync("import matplotlib; matplotlib.__version__");
        const spVer = await pyodide.runPythonAsync("import scipy; scipy.__version__");
        const sklVer = await pyodide.runPythonAsync("import sklearn; sklearn.__version__");

        updateLibVersion("pandas", pdVer.trim());
        updateLibVersion("numpy", npVer.trim());
        updateLibVersion("matplotlib", mplVer.trim());
        updateLibVersion("scipy", spVer.trim());
        updateLibVersion("sklearn", sklVer.trim());

        try {
          const snsVer = await pyodide.runPythonAsync("import seaborn as sns; sns.__version__");
          updateLibVersion("seaborn", snsVer.trim());
        } catch {}
      } catch (e) {
        console.warn("Could not fetch library versions:", e);
      }

      // All required packages loaded successfully! Set ready.
      notifyPyodideState({ status: 'ready', error: null });

      return pyodide;
    } catch (err: any) {
      console.error('Failed to initialize Pyodide:', err);
      const errorMsg = err.message || 'Unknown error initializing Python environment and packages.';
      notifyPyodideState({ status: 'error', error: errorMsg });
      pyodidePromise = null; // Reset so retry is possible
      throw err;
    }
  })();

  return pyodidePromise;
}

// 1. Python Operation: Check Missing Values
export async function pyodideCheckMissing(csvText: string): Promise<any> {
  const pyodide = await initPyodide();
  
  // Expose CSV to Python globals safely
  pyodide.globals.set('csv_data_raw', csvText);

  const pythonCode = `
import pandas as pd
import json
import io

df = pd.read_csv(io.StringIO(csv_data_raw))
missing_counts = df.isnull().sum()
missing_dict = missing_counts.to_dict()

# Calculate missing percentages
total_rows = len(df)
missing_percentages = {k: float(v / total_rows * 100) if total_rows > 0 else 0.0 for k, v in missing_dict.items()}

# Construct summary for Recharts
missing_summary = [
    {
        "name": col, 
        "missing": int(missing_dict[col]), 
        "percent": round(missing_percentages[col], 1),
        "present": total_rows - int(missing_dict[col])
    } for col in df.columns
]

result = {
    "total_rows": total_rows,
    "columns_count": len(df.columns),
    "columns": list(df.columns),
    "missing_counts": missing_dict,
    "missing_summary": missing_summary,
    "has_missing": any(v > 0 for v in missing_dict.values())
}
json.dumps(result)
  `;
  
  const rawJson = await pyodide.runPythonAsync(pythonCode);
  return JSON.parse(rawJson);
}

// 2. Python Operation: Check Duplicates
export async function pyodideCheckDuplicates(csvText: string): Promise<any> {
  const pyodide = await initPyodide();
  pyodide.globals.set('csv_data_raw', csvText);

  const pythonCode = `
import pandas as pd
import json
import io

df = pd.read_csv(io.StringIO(csv_data_raw))
total_rows = len(df)
dup_mask = df.duplicated()
duplicate_count = int(dup_mask.sum())

# Get duplicate records indices or preview
dup_preview = []
if duplicate_count > 0:
    dup_preview = df[dup_mask].head(5).to_dict(orient="records")

result = {
    "total_rows": total_rows,
    "duplicate_count": duplicate_count,
    "unique_count": total_rows - duplicate_count,
    "duplicate_preview": dup_preview,
    "duplicate_summary": [
        {"name": "Unique Rows", "count": total_rows - duplicate_count},
        {"name": "Duplicate Rows", "count": duplicate_count}
    ]
}
json.dumps(result)
  `;

  const rawJson = await pyodide.runPythonAsync(pythonCode);
  return JSON.parse(rawJson);
}

// 3. Python Operation: Descriptive Statistics & Histogram
export async function pyodideSummaryStatistics(csvText: string): Promise<any> {
  const pyodide = await initPyodide();
  pyodide.globals.set('csv_data_raw', csvText);

  const pythonCode = `
import pandas as pd
import json
import io

df = pd.read_csv(io.StringIO(csv_data_raw))
total_rows = len(df)

# Separate types
numeric_cols = df.select_dtypes(include=['number']).columns.tolist()
categorical_cols = df.select_dtypes(exclude=['number']).columns.tolist()

summary = {}
for col in numeric_cols:
    desc = df[col].describe()
    summary[col] = {
        "count": int(desc["count"]),
        "mean": float(desc["mean"]) if not pd.isna(desc["mean"]) else 0.0,
        "std": float(desc["std"]) if not pd.isna(desc["std"]) else 0.0,
        "min": float(desc["min"]) if not pd.isna(desc["min"]) else 0.0,
        "25%": float(desc["25%"]) if not pd.isna(desc["25%"]) else 0.0,
        "50%": float(desc["50%"]) if not pd.isna(desc["50%"]) else 0.0,
        "75%": float(desc["75%"]) if not pd.isna(desc["75%"]) else 0.0,
        "max": float(desc["max"]) if not pd.isna(desc["max"]) else 0.0,
    }

# Also produce distribution bins for each numerical column
def get_histogram_bins(col_series, num_bins=6):
    clean_series = col_series.dropna()
    if clean_series.empty:
        return []
    
    val_min, val_max = float(clean_series.min()), float(clean_series.max())
    if val_min == val_max:
        return [{"name": str(val_min), "count": len(clean_series)}]
        
    bin_width = (val_max - val_min) / num_bins
    bins_data = []
    
    for i in range(num_bins):
        b_start = val_min + i * bin_width
        b_end = b_start + bin_width
        
        if i == num_bins - 1:
            count = int(((clean_series >= b_start) & (clean_series <= b_end)).sum())
        else:
            count = int(((clean_series >= b_start) & (clean_series < b_end)).sum())
            
        bins_data.append({
            "name": f"{b_start:.1f}-{b_end:.1f}",
            "count": count
        })
    return bins_data

histograms = {}
for col in numeric_cols:
    histograms[col] = get_histogram_bins(df[col])

# Calculate categorical columns summary
cat_summary = {}
for col in categorical_cols:
    vc = df[col].value_counts().head(8) # Top 8 categories
    cat_summary[col] = [{"name": str(k), "count": int(v)} for k, v in vc.items()]

result = {
    "total_rows": total_rows,
    "numeric_columns": numeric_cols,
    "categorical_columns": categorical_cols,
    "summary": summary,
    "histograms": histograms,
    "categorical_counts": cat_summary
}
json.dumps(result)
  `;

  const rawJson = await pyodide.runPythonAsync(pythonCode);
  return JSON.parse(rawJson);
}
