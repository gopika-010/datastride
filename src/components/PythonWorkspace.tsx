import React, { useState, useEffect, useRef, useMemo } from "react";
import { User } from "../types";
import { 
  Play, 
  RotateCcw, 
  Download, 
  Upload, 
  Database, 
  Code2, 
  Sparkles, 
  Terminal, 
  X, 
  Lightbulb, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  ChevronRight, 
  ChevronLeft, 
  Maximize2, 
  Trash2, 
  HelpCircle, 
  FileSpreadsheet, 
  Layers, 
  Copy, 
  Check, 
  ExternalLink, 
  RefreshCw, 
  Wand2, 
  Eye, 
  BookOpen,
  FlaskConical,
  BarChart2,
  FileCode2,
  MessageSquare,
  ShieldCheck,
  Flame,
  LineChart,
  Search,
  Sliders,
  Sun,
  Moon,
  Loader2,
  HelpCircle as QuestionIcon
} from "lucide-react";
import { 
  initPyodide, 
  ensureImportedPackagesLoaded, 
  subscribeToPyodideState, 
  getPyodideState, 
  PyodideState,
  decodePythonOutput,
  formatPyodideResult,
  PythonExecutionResult
} from "../pyodideHelper";
import { ALL_PRELOADED_DATASETS } from "../data/preloadedDatasets";
import Editor from "@monaco-editor/react";
import {
  PythonExecutionErrorDisplay,
  DatasetUploadErrorCard
} from "./StandardErrors";
import DatasetLibrary, { DatasetItem } from "./DatasetLibrary";
import { mentorContextManager } from "../services/mentorContext";
import { formatPythonCode } from "../utils/pythonFormatter";

interface PythonWorkspaceProps {
  user: User;
  onUserUpdate: (updatedUser: User) => void;
  initialCode?: string | null;
  initialDatasetId?: string | null;
  onClearInitial?: () => void;
}

export interface PreloadedDataset {
  id: string;
  name: string;
  category: string;
  description: string;
  csvData: string;
  rows?: number;
  cols?: number;
  binaryData?: Uint8Array;
  isExcel?: boolean;
}

// 5 Core Preloaded Datasets for AI Coding Lab
export const LAB_DATASETS: PreloadedDataset[] = [
  {
    id: "iris_dataset",
    name: "Iris",
    category: "Classification",
    description: "Classic 150-sample flower measurement dataset (sepal & petal length/width).",
    rows: 150,
    cols: 5,
    csvData: `sepal_length,sepal_width,petal_length,petal_width,species
5.1,3.5,1.4,0.2,setosa
4.9,3.0,1.4,0.2,setosa
4.7,3.2,1.3,0.2,setosa
7.0,3.2,4.7,1.4,versicolor
6.4,3.2,4.5,1.5,versicolor
6.3,3.3,6.0,2.5,virginica
5.8,2.7,5.1,1.9,virginica`
  },
  {
    id: "titanic_dataset",
    name: "Titanic",
    category: "Survival",
    description: "Passenger demographic attributes, fare classes, and survival records.",
    rows: 891,
    cols: 7,
    csvData: `PassengerId,Survived,Pclass,Name,Sex,Age,Fare
1,0,3,Braund Mr. Owen Harris,male,22,7.25
2,1,1,Cumings Mrs. John Bradley,female,38,71.28
3,1,3,Heikkinen Miss. Laina,female,26,7.925
4,1,1,Futrelle Mrs. Jacques Heath,female,35,53.1
5,0,3,Allen Mr. William Henry,male,35,8.05
6,0,3,Moran Mr. James,male,28,8.45`
  },
  {
    id: "diabetes_dataset",
    name: "Diabetes",
    category: "Healthcare",
    description: "Patient glucose levels, blood pressure, BMI, and diabetes diagnoses.",
    rows: 768,
    cols: 5,
    csvData: `Glucose,BloodPressure,BMI,Age,Outcome
148,72,33.6,50,1
85,66,26.6,31,0
183,64,23.3,32,1
89,66,28.1,21,0
137,40,43.1,33,1
103,116,25.6,30,0
197,70,30.5,53,1`
  },
  {
    id: "netflix_dataset",
    name: "Netflix",
    category: "Entertainment",
    description: "Catalog titles, release years, ratings, and genre classifications.",
    rows: 8807,
    cols: 5,
    csvData: `Title,Type,ReleaseYear,Rating,Duration
Stranger Things,TV Show,2016,TV-MA,4 Seasons
The Crown,TV Show,2016,TV-MA,6 Seasons
Inception,Movie,2010,PG-13,148 min
Breaking Bad,TV Show,2008,TV-MA,5 Seasons
Interstellar,Movie,2014,PG-13,169 min`
  },
  {
    id: "sales_dataset",
    name: "Sales",
    category: "Retail",
    description: "Product orders, sales revenue, store ratings, and delivery times.",
    rows: 1000,
    cols: 6,
    csvData: `OrderID,Product,Category,Revenue,Rating,DaysToShip
101,Laptop,Electronics,1200,4.8,3
102,Headphones,Electronics,150,4.2,2
103,Coffee Maker,Home,89,4.5,5
104,Desk Chair,Furniture,250,3.9,7
105,Sneakers,Apparel,110,4.7,1`
  }
];

const DEFAULT_STARTER_CODE = `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

print("=== Dataset Overview ===")
print(f"Shape: {df.shape[0]} rows x {df.shape[1]} columns")

print("\\n--- Column Names & Data Types ---")
print(df.dtypes)

print("\\n--- First 5 Rows ---")
print(df.head())

print("\\n--- Summary Statistics ---")
print(df.describe(include='all'))
`;

// Code Snippet Examples for Load Example Quick Action
const CODE_EXAMPLES = [
  {
    title: "1. Dataset Overview & Summary Stats",
    code: `# Inspect dataset structure, dtypes, and summary statistics
import pandas as pd
import numpy as np

print("=== DATASET INFORMATION ===")
print(df.info())

print("\\n=== SUMMARY STATISTICS ===")
print(df.describe())

print("\\n=== MISSING VALUES COUNT ===")
print(df.isna().sum())
`
  },
  {
    title: "2. Matplotlib & Seaborn Chart",
    code: `# Visualize distributions using Seaborn & Matplotlib
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

plt.figure(figsize=(7, 3.8))
sns.set_theme(style="whitegrid")

numeric_cols = df.select_dtypes(include=['number']).columns.tolist()

if len(numeric_cols) >= 2:
    sns.scatterplot(data=df, x=numeric_cols[0], y=numeric_cols[1], color="#0A84E3", s=80, alpha=0.85)
    plt.title(f"Relationship: {numeric_cols[0]} vs {numeric_cols[1]}", fontsize=11, fontweight='bold')
elif len(numeric_cols) == 1:
    sns.histplot(df[numeric_cols[0]], kde=True, color="#0756B8", bins=10)
    plt.title(f"Distribution of {numeric_cols[0]}", fontsize=11, fontweight='bold')
else:
    print("No numeric columns available for plotting.")

plt.tight_layout()
plt.show()
`
  },
  {
    title: "3. Interactive Plotly Graph",
    code: `# Interactive visualization with Plotly Express
import plotly.express as px
import pandas as pd

numeric_cols = df.select_dtypes(include=['number']).columns.tolist()

if len(numeric_cols) >= 2:
    fig = px.scatter(df, x=numeric_cols[0], y=numeric_cols[1], 
                     title=f"Interactive Plot: {numeric_cols[0]} vs {numeric_cols[1]}",
                     template="plotly_white")
    fig.update_traces(marker=dict(size=10, color="#0A84E3"))
    fig.show()
else:
    fig = px.bar(df, title="Dataset Columns Overview", template="plotly_white")
    fig.show()
`
  },
  {
    title: "4. Filter, Group & Aggregate Data",
    code: `# Data filtering, grouping, and statistical aggregation
import pandas as pd

num_cols = df.select_dtypes(include=['number']).columns.tolist()
cat_cols = df.select_dtypes(include=['object']).columns.tolist()

if cat_cols and num_cols:
    grouped = df.groupby(cat_cols[0])[num_cols[0]].agg(['mean', 'median', 'count']).round(2)
    print(f"=== Aggregated Grouping by '{cat_cols[0]}' ===")
    print(grouped)
else:
    print("=== First 5 Records ===")
    print(df.head())
`
  },
  {
    title: "5. Linear Regression (Scikit-Learn)",
    code: `# Train a simple linear regression model with Scikit-Learn
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression

num_cols = df.select_dtypes(include=[np.number]).columns.tolist()

if len(num_cols) >= 2:
    X = df[[num_cols[0]]].dropna()
    y = df[num_cols[1]].iloc[X.index]
    
    model = LinearRegression()
    model.fit(X, y)
    
    print(f"Feature: {num_cols[0]}  ->  Target: {num_cols[1]}")
    print(f"Model Slope (Coefficient): {model.coef_[0]:.4f}")
    print(f"Model Intercept: {model.intercept_:.4f}")
    print(f"R² Score: {model.score(X, y):.4f}")
else:
    print("Need at least 2 numeric columns for regression modeling.")
`
  }
];

interface SmartDebuggerOutput {
  errorName: string;
  explanation: string;
  possibleCause: string;
  suggestedFix: string;
  docUrl?: string;
  rawLine?: string;
}

function parseSmartError(rawError: string): SmartDebuggerOutput {
  const cleanError = rawError.trim();
  
  if (cleanError.includes("NameError")) {
    const match = cleanError.match(/name '([^']+)' is not defined/);
    const varName = match ? match[1] : "variable";
    return {
      errorName: "NameError (Undefined Variable)",
      explanation: `Python tried to reference '${varName}', but it has not been defined in memory yet.`,
      possibleCause: `Typo in the variable name, or the line defining '${varName}' was deleted or executed out of order.`,
      suggestedFix: `Check the spelling of '${varName}' or make sure you assign it a value before referencing it (e.g. ${varName} = ...).`,
      docUrl: "https://docs.python.org/3/library/exceptions.html#NameError",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("KeyError")) {
    const match = cleanError.match(/KeyError: ['"]?([^'"]+)['"]?/);
    const keyName = match ? match[1] : "column";
    return {
      errorName: "KeyError (Missing Column or Key)",
      explanation: `The column or key '${keyName}' does not exist in the DataFrame or dictionary.`,
      possibleCause: `Case sensitivity mismatch (e.g. 'Age' vs 'age'), leading/trailing spaces, or column name typo.`,
      suggestedFix: `Run 'print(df.columns)' to verify the exact column names present in the active dataset.`,
      docUrl: "https://pandas.pydata.org/docs/user_guide/indexing.html",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("SyntaxError")) {
    return {
      errorName: "SyntaxError (Invalid Python Syntax)",
      explanation: "Python encountered code that violates Python language grammar rules.",
      possibleCause: "Missing colon ':', unclosed parenthesis '()', missing quotation mark, or invalid indentation.",
      suggestedFix: "Check the highlighted line. Ensure colons follow 'if', 'for', 'def', and all parentheses and quotes are properly paired.",
      docUrl: "https://docs.python.org/3/tutorial/errors.html",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("TypeError")) {
    return {
      errorName: "TypeError (Incompatible Data Types)",
      explanation: "An operation was attempted on data types that do not support it together.",
      possibleCause: "Trying to add a string and a number (e.g. '10' + 5) or passing incorrect argument types to a function.",
      suggestedFix: "Use explicit type conversion like int(), float(), or str(), or inspect column types with df.dtypes.",
      docUrl: "https://docs.python.org/3/library/exceptions.html#TypeError",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("AttributeError")) {
    const match = cleanError.match(/attribute '([^']+)'/);
    const attrName = match ? match[1] : "method";
    return {
      errorName: "AttributeError (Method or Attribute Not Found)",
      explanation: `The object does not have a property or method named '${attrName}'.`,
      possibleCause: `Typo in method name (e.g. df.head1() instead of df.head()), or the variable is not of the expected DataFrame/Array type.`,
      suggestedFix: `Verify object type with type(x) to inspect supported methods in Pandas / NumPy documentation.`,
      docUrl: "https://pandas.pydata.org/docs/reference/index.html",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("IndentationError")) {
    return {
      errorName: "IndentationError (Misaligned Code Block)",
      explanation: "Python requires consistent 4-space indentation for code blocks inside loops, functions, or conditionals.",
      possibleCause: "Mixing spaces and tabs, or forgetting to indent lines inside a 'def', 'for', or 'if' block.",
      suggestedFix: "Press Tab or use 4 spaces consistently for all lines inside code blocks.",
      docUrl: "https://docs.python.org/3/reference/lexical_analysis.html#indentation",
      rawLine: cleanError.split('\n').pop()
    };
  }

  if (cleanError.includes("IndexError")) {
    return {
      errorName: "IndexError (Index Out of Range)",
      explanation: "Tried to access an element at an index position that doesn't exist in the list or array.",
      possibleCause: "The list is shorter than expected, or indices start at 0 instead of 1.",
      suggestedFix: "Check list length using len(my_list) before indexing.",
      docUrl: "https://docs.python.org/3/library/exceptions.html#IndexError",
      rawLine: cleanError.split('\n').pop()
    };
  }

  const lines = cleanError.split("\n").filter(l => l.trim().length > 0);
  const lastLine = lines[lines.length - 1] || "Execution error occurred.";

  return {
    errorName: "Python Runtime Error",
    explanation: "The Python engine encountered an exception while evaluating your script.",
    possibleCause: lastLine,
    suggestedFix: "Review variable assignments, check syntax, and verify DataFrame column names.",
    docUrl: "https://docs.python.org/3/",
    rawLine: lastLine
  };
}

function PlotlyGraph({ plotlyData }: { plotlyData: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !plotlyData) return;

    let timer: any;
    const renderPlot = () => {
      try {
        const figObj = typeof plotlyData === "string" ? JSON.parse(plotlyData) : plotlyData;
        const data = figObj.data || [];
        const layout = {
          autosize: true,
          margin: { t: 30, r: 20, l: 40, b: 40 },
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
          font: { family: "Inter, sans-serif", size: 11, color: "#526B8A" },
          ...(figObj.layout || {})
        };
        const config = {
          responsive: true,
          displayModeBar: true,
          displaylogo: false
        };

        if ((window as any).Plotly) {
          (window as any).Plotly.react(containerRef.current, data, layout, config);
        } else {
          timer = setTimeout(renderPlot, 150);
        }
      } catch (e) {
        console.error("Plotly rendering error:", e);
      }
    };

    renderPlot();

    const handleResize = () => {
      if ((window as any).Plotly && containerRef.current) {
        try {
          (window as any).Plotly.Plots.resize(containerRef.current);
        } catch {}
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [plotlyData]);

  return (
    <div className="w-full bg-white dark:bg-[#0B1220] border border-[#DCE8F5] dark:border-[#243650] rounded-xl p-2 flex flex-col items-center justify-center min-h-[280px]">
      <div ref={containerRef} className="w-full h-[280px] min-h-[260px]" />
    </div>
  );
}

export default function PythonWorkspace({ 
  user, 
  onUserUpdate,
  initialCode,
  initialDatasetId,
  onClearInitial
}: PythonWorkspaceProps) {
  // Active dataset
  const [selectedDs, setSelectedDs] = useState<PreloadedDataset>(() => {
    if (initialDatasetId) {
      const match = LAB_DATASETS.find(d => d.id === initialDatasetId || d.name.toLowerCase() === initialDatasetId.toLowerCase());
      if (match) return match;
    }
    return LAB_DATASETS[0];
  });
  
  // Custom uploaded datasets list
  const [customDatasets, setCustomDatasets] = useState<PreloadedDataset[]>([]);

  // Code editor state
  const [code, setCode] = useState<string>(() => {
    if (initialCode) return initialCode;
    const cached = localStorage.getItem("datastride_lab_code") || localStorage.getItem("learnpulse_lab_code");
    if (cached && !cached.includes("item.") && !cached.includes("{item.name}")) {
      return cached;
    }
    return DEFAULT_STARTER_CODE;
  });

  // Handle external initialization trigger if provided
  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
    }
    if (initialDatasetId) {
      const match = LAB_DATASETS.find(d => d.id === initialDatasetId || d.name.toLowerCase() === initialDatasetId.toLowerCase());
      if (match) setSelectedDs(match);
    }
    if (onClearInitial && (initialCode || initialDatasetId)) {
      onClearInitial();
    }
  }, [initialCode, initialDatasetId]);

  // Auto-save indicator
  const [autoSaveStatus, setAutoSaveStatus] = useState<"saved" | "saving">("saved");

  // Output terminal & Pyodide runtime state
  const [pyodideState, setPyodideState] = useState<PyodideState>(getPyodideState());
  const [executing, setExecuting] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string>("Ready! Write your Python code and click 'Run Code' to execute live.");
  const [executionDetails, setExecutionDetails] = useState<PythonExecutionResult | null>(null);
  const [smartError, setSmartError] = useState<SmartDebuggerOutput | null>(null);

  // Editor Theme Toggle ("vs" = clean light, "vs-dark" = dark)
  const [editorTheme, setEditorTheme] = useState<"vs" | "vs-dark">("vs");
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [isCopyCodeSuccess, setIsCopyCodeSuccess] = useState(false);
  const [isFormatSuccess, setIsFormatSuccess] = useState(false);
  const [isClearSuccess, setIsClearSuccess] = useState(false);
  const editorRef = useRef<any>(null);

  // Visualization state
  const [latestGraph, setLatestGraph] = useState<{ type: "matplotlib" | "plotly"; data: string } | null>(null);
  const [isExpandedPlotOpen, setIsExpandedPlotOpen] = useState(false);

  // Active Results Tab: "output" | "visualization"
  const [activeResultsTab, setActiveResultsTab] = useState<"output" | "visualization">("output");

  // Quick Action Example Selector Dropdown State
  const [showExampleMenu, setShowExampleMenu] = useState(false);

  // Dedicated Dataset Library Full View / Drawer Modal
  const [isDatasetLibraryOpen, setIsDatasetLibraryOpen] = useState(false);

  // Dedicated AI Mentor Drawer & Chat State
  const [isAiMentorOpen, setIsAiMentorOpen] = useState(false);
  const [aiMentorQuery, setAiMentorQuery] = useState("");
  const [isAiMentorLoading, setIsAiMentorLoading] = useState(false);
  const [aiMentorSuggestions, setAiMentorSuggestions] = useState<string[]>([
    "Explain my current code",
    "How do I filter rows with pandas?",
    "Show how to plot a histogram",
    "💡 Give Hint"
  ]);
  const [aiMentorChat, setAiMentorChat] = useState<{ sender: "user" | "ai"; text: string }[]>([
    {
      sender: "ai",
      text: "Hey! I'm your Data Stride Python Coding Mentor. Ask me anything about pandas syntax, fixing errors, or choosing the right chart."
    }
  ]);

  // Synchronize Python Workspace State to global AI Mentor context manager
  const currentErrStr = executionDetails?.stderr || smartError?.explanation || undefined;
  const activeDatasetCols = useMemo(() => {
    const rawData = selectedDs.csvData || (selectedDs as any).csvText || "";
    if (!rawData) return [];
    return rawData
      .split("\n")[0]
      .split(",")
      .map((c: string) => c.trim().replace(/^"|"$/g, ""))
      .filter(Boolean);
  }, [selectedDs.csvData, (selectedDs as any).csvText]);

  // Proactively keep Pyodide runtime df in sync whenever selected dataset changes
  useEffect(() => {
    const syncDatasetToPyodide = async () => {
      if (pyodideState.status === "ready") {
        try {
          const pyodide = await initPyodide();
          if (selectedDs.isExcel && selectedDs.binaryData) {
            pyodide.FS.writeFile("uploaded_file.xlsx", selectedDs.binaryData);
            await pyodide.runPythonAsync(`
import pandas as pd
df = pd.read_excel("uploaded_file.xlsx", engine="openpyxl")
`);
          } else {
            const rawCsv = selectedDs.csvData || (selectedDs as any).csvText || "";
            pyodide.globals.set('csv_raw_buffer', rawCsv);
            await pyodide.runPythonAsync(`
import pandas as pd
import io
df = pd.read_csv(io.StringIO(csv_raw_buffer))
`);
          }
        } catch (e) {
          console.warn("Dataset sync to Pyodide:", e);
        }
      }
    };
    syncDatasetToPyodide();
  }, [selectedDs, pyodideState.status]);

  useEffect(() => {
    mentorContextManager.updateContext({
      currentSection: "code",
      currentTopic: "Python & Pandas Lab",
      currentDataset: selectedDs.name,
      datasetColumns: activeDatasetCols,
      currentCode: code,
      currentError: currentErrStr,
      currentOutput: terminalOutput
    });
  }, [selectedDs.name, activeDatasetCols, code, currentErrStr, terminalOutput]);

  const handleSendAiMentor = async (customQuery?: string) => {
    const query = customQuery || aiMentorQuery;
    if (!query.trim() || isAiMentorLoading) return;

    const userMsg = query.trim();
    const updated = [...aiMentorChat, { sender: "user" as const, text: userMsg }];
    setAiMentorChat(updated);
    if (!customQuery) setAiMentorQuery("");
    setIsAiMentorLoading(true);

    try {
      const res = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSection: "code",
          currentTopic: "Python & Pandas Coding",
          messages: updated.map(m => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text
          })),
          action: userMsg.toLowerCase().includes("hint") ? "give_hint" : undefined,
          currentDataset: selectedDs.name,
          datasetColumns: activeDatasetCols,
          currentCode: code,
          currentError: executionDetails?.stderr || (smartError ? smartError.explanation : undefined),
          currentOutput: terminalOutput
        })
      });

      const data = await res.json();
      if (data && data.message) {
        setAiMentorChat(prev => [...prev, { sender: "ai", text: data.message }]);
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          setAiMentorSuggestions(data.suggestions);
        }
      } else {
        throw new Error("No message returned");
      }
    } catch (err) {
      setAiMentorChat(prev => [
        ...prev,
        {
          sender: "ai",
          text: "Hmm, I couldn't reach the AI Mentor right now. You can continue writing code or inspect data types with `print(df.dtypes)`."
        }
      ]);
    } finally {
      setIsAiMentorLoading(false);
    }
  };

  // Dedicated Error States
  const [uploadError, setUploadError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dynamic Theme Detection (Light vs Dark)
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  // Study time tracking
  useEffect(() => {
    if (!user || !user.id) return;
    let lastActive = Date.now();
    let activeSeconds = 0;

    const handleActivity = () => { lastActive = Date.now(); };
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    events.forEach(e => window.addEventListener(e, handleActivity));

    const interval = setInterval(() => {
      if (Date.now() - lastActive < 60000) {
        activeSeconds += 1;
        if (activeSeconds >= 60) {
          activeSeconds = 0;
          fetch(`/api/progress/${user.id}/update`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ timeSpentIncrement: 1 })
          }).then(res => res.json()).then(data => {
            if (data && data.user) onUserUpdate(data.user);
          }).catch(err => console.error(err));
        }
      }
    }, 1000);

    return () => {
      events.forEach(e => window.removeEventListener(e, handleActivity));
      clearInterval(interval);
    };
  }, [user, onUserUpdate]);

  // Subscribe to Pyodide Initialization
  useEffect(() => {
    let isMounted = true;
    const unsubscribe = subscribeToPyodideState((state) => {
      if (isMounted) setPyodideState(state);
    });

    initPyodide().catch(err => console.error("Pyodide init error:", err));

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Auto-save code
  useEffect(() => {
    setAutoSaveStatus("saving");
    const timer = setTimeout(() => {
      localStorage.setItem("datastride_lab_code", code);
      setAutoSaveStatus("saved");
    }, 800);
    return () => clearTimeout(timer);
  }, [code]);

  // File Upload Handler (.csv & .xlsx)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(false);
    const fileName = file.name;
    const fileExtension = fileName.split('.').pop()?.toLowerCase();

    if (fileExtension === "csv") {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const text = event.target?.result as string;
          if (!text) {
            setUploadError(true);
            return;
          }
          const lines = text.trim().split("\n");
          const rowCount = Math.max(1, lines.length - 1);
          const colCount = lines[0] ? lines[0].split(",").length : 0;

          const uploadedDataset: PreloadedDataset = {
            id: `custom_${Date.now()}`,
            name: fileName.replace(/\.[^/.]+$/, ""),
            category: "Uploaded CSV",
            description: `Custom uploaded dataset (${fileName})`,
            csvData: text,
            rows: rowCount,
            cols: colCount
          };
          setCustomDatasets(prev => [uploadedDataset, ...prev]);
          setSelectedDs(uploadedDataset);
          setTerminalOutput(`Mounted dataset '${fileName}'. Available in memory as 'df' (${rowCount} rows × ${colCount} cols).`);
        } catch {
          setUploadError(true);
        }
      };
      reader.onerror = () => setUploadError(true);
      reader.readAsText(file);
    } else if (fileExtension === "xlsx" || fileExtension === "xls") {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const arrayBuffer = event.target?.result as ArrayBuffer;
          if (!arrayBuffer) {
            setUploadError(true);
            return;
          }
          const uint8Array = new Uint8Array(arrayBuffer);
          const uploadedDataset: PreloadedDataset = {
            id: `custom_${Date.now()}`,
            name: fileName.replace(/\.[^/.]+$/, ""),
            category: "Uploaded Excel",
            description: `Custom Excel dataset (${fileName})`,
            csvData: "",
            binaryData: uint8Array,
            isExcel: true
          };
          setCustomDatasets(prev => [uploadedDataset, ...prev]);
          setSelectedDs(uploadedDataset);
          setTerminalOutput(`Mounted Excel file '${fileName}'. Available in memory as 'df'.`);
        } catch {
          setUploadError(true);
        }
      };
      reader.onerror = () => setUploadError(true);
      reader.readAsArrayBuffer(file);
    } else {
      setUploadError(true);
    }
  };

  // Execute Code Logic
  const runCode = async () => {
    if (executing) return;

    setExecuting(true);
    if (pyodideState.status !== "ready") {
      setTerminalOutput("🚀 Initializing Python WebAssembly environment (first load may take a moment)...");
    } else {
      setTerminalOutput("Executing Python code on WebAssembly runtime...");
    }
    setSmartError(null);
    setExecutionDetails(null);

    const stdoutLogs: string[] = [];
    const stderrLogs: string[] = [];

    try {
      const pyodide = await initPyodide();

      // Configure stdout and stderr capture with UTF-8 decoding
      pyodide.setStdout({
        batched: (msg: any) => {
          const text = decodePythonOutput(msg);
          stdoutLogs.push(text);
        }
      });

      pyodide.setStderr({
        batched: (msg: any) => {
          const text = decodePythonOutput(msg);
          stderrLogs.push(text);
        }
      });

      // Load dataset into Python global 'df'
      if (selectedDs.isExcel && selectedDs.binaryData) {
        pyodide.FS.writeFile("uploaded_file.xlsx", selectedDs.binaryData);
        await pyodide.runPythonAsync(`
import pandas as pd
df = pd.read_excel("uploaded_file.xlsx", engine="openpyxl")
`);
      } else {
        const rawCsv = selectedDs.csvData || (selectedDs as any).csvText || "";
        pyodide.globals.set('csv_raw_buffer', rawCsv);
        await pyodide.runPythonAsync(`
import pandas as pd
import io
df = pd.read_csv(io.StringIO(csv_raw_buffer))
`);
      }

      // Hook matplotlib & plotly show functions
      const preExecHook = `
import sys, io

_captured_mpl_figures = []
_captured_plotly_json = None

try:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    plt.close('all')

    def _custom_mpl_show(*args, **kwargs):
        global _captured_mpl_figures
        fig = plt.gcf()
        if fig and len(fig.get_axes()) > 0:
            _captured_mpl_figures.append(fig)

    plt.show = _custom_mpl_show
except Exception:
    pass

try:
    import plotly.io as pio
    def _custom_plotly_show(fig, *args, **kwargs):
        global _captured_plotly_json
        if hasattr(fig, 'to_json'):
            _captured_plotly_json = fig.to_json()
        elif isinstance(fig, dict):
            import json
            _captured_plotly_json = json.dumps(fig)
    pio.show = _custom_plotly_show
except Exception:
    pass
`;

      await pyodide.runPythonAsync(preExecHook);
      await ensureImportedPackagesLoaded(pyodide, code);
      await pyodide.runPythonAsync(preExecHook);

      // Evaluate user script
      const evalResult = await pyodide.runPythonAsync(code);
      pyodide.globals.set('_eval_res', evalResult !== undefined ? evalResult : null);

      // Flush Python output streams
      try {
        await pyodide.runPythonAsync("import sys; sys.stdout.flush(); sys.stderr.flush()");
      } catch {}

      const stdoutText = stdoutLogs.join("\n");
      const stderrText = stderrLogs.join("\n");
      const resultText = formatPyodideResult(evalResult);

      const hasStdout = Boolean(stdoutText && stdoutText.trim().length > 0);
      const hasStderr = Boolean(stderrText && stderrText.trim().length > 0);
      const hasResult = Boolean(resultText && resultText.trim().length > 0);

      let formattedOutput = "";
      if (hasStdout) {
        formattedOutput += stdoutText;
      }
      if (hasStderr) {
        if (formattedOutput) formattedOutput += "\n\n";
        formattedOutput += `[STDERR]\n${stderrText}`;
      }
      if (hasResult) {
        if (formattedOutput) formattedOutput += "\n\n";
        formattedOutput += `[RESULT]\n${resultText}`;
      }
      if (!formattedOutput) {
        formattedOutput = "Code executed successfully (no stdout produced).";
      }

      setTerminalOutput(formattedOutput);
      setExecutionDetails({
        stdout: stdoutText,
        stderr: stderrText,
        result: resultText,
        formattedOutput,
        hasOutput: hasStdout || hasStderr || hasResult
      });

      // Extract Plot
      const plotScript = `
import json, io, base64

_extracted_graph = {"type": None, "data": None}

try:
    global _captured_plotly_json
    if _captured_plotly_json:
        _extracted_graph["type"] = "plotly"
        _extracted_graph["data"] = _captured_plotly_json
    elif '_eval_res' in globals() and _eval_res is not None:
        val = _eval_res
        if hasattr(val, 'to_json'):
            _extracted_graph["type"] = "plotly"
            _extracted_graph["data"] = val.to_json()
except Exception:
    pass

if _extracted_graph["type"] is None:
    try:
        import matplotlib.pyplot as plt
        global _captured_mpl_figures
        fig = _captured_mpl_figures[-1] if _captured_mpl_figures else plt.gcf()
        if fig and len(fig.get_axes()) > 0:
            buf = io.BytesIO()
            fig.savefig(buf, format='png', bbox_inches='tight', dpi=140)
            buf.seek(0)
            _extracted_graph["type"] = "matplotlib"
            _extracted_graph["data"] = base64.b64encode(buf.read()).decode('utf-8')
            plt.close('all')
    except Exception:
        pass

json.dumps(_extracted_graph)
`;

      const graphJson = await pyodide.runPythonAsync(plotScript);
      let foundGraph = false;
      if (graphJson) {
        const parsed = JSON.parse(graphJson);
        if (parsed && parsed.type && parsed.data) {
          setLatestGraph({ type: parsed.type, data: parsed.data });
          setActiveResultsTab("visualization");
          foundGraph = true;
        }
      }

      if (!foundGraph) {
        setActiveResultsTab("output");
      }

      // Award XP
      onUserUpdate({ ...user, xp: (user.xp || 0) + 10 });

    } catch (err: any) {
      const errMsg = err.message || String(err);
      const stdoutText = stdoutLogs.join("\n");
      const stderrText = stderrLogs.join("\n");
      
      const errorOutput = stdoutText 
        ? `${stdoutText}\n\n[STDERR]\n${errMsg}` 
        : `Execution Failed:\n${errMsg}`;
      
      setTerminalOutput(errorOutput);
      setExecutionDetails({
        stdout: stdoutText,
        stderr: stderrText ? `${stderrText}\n${errMsg}` : errMsg,
        result: null,
        formattedOutput: errorOutput,
        hasOutput: true
      });
      setSmartError(parseSmartError(errMsg));
      setActiveResultsTab("output");
    } finally {
      setExecuting(false);
    }
  };

  // Keyboard shortcut: Cmd/Ctrl + Enter to run
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runCode();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [code, selectedDs, pyodideState]);

  // Copy Entire Code Script to Clipboard (Mobile-safe with fallbacks)
  const handleCopyAllCode = async () => {
    const currentCode = editorRef.current ? editorRef.current.getValue() : code;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(currentCode);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch (err) {
      // Fallback using temporary textarea
      const textarea = document.createElement("textarea");
      textarea.value = currentCode;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        console.warn("Fallback copy failed:", e);
      }
      document.body.removeChild(textarea);
    }

    // Visually highlight selection in editor for mobile feedback
    if (editorRef.current) {
      const model = editorRef.current.getModel();
      if (model) {
        editorRef.current.setSelection(model.getFullModelRange());
      }
    }

    setIsCopyCodeSuccess(true);
    setTimeout(() => setIsCopyCodeSuccess(false), 2000);
  };

  // Code Formatting with PEP 8 Indentation & Spacing Standards
  const handleFormatCode = () => {
    try {
      const formatted = formatPythonCode(code);
      setCode(formatted);
      if (editorRef.current) {
        editorRef.current.setValue(formatted);
      }
      setIsFormatSuccess(true);
      setTimeout(() => setIsFormatSuccess(false), 2000);
    } catch (err) {
      console.warn("Formatting failed:", err);
    }
  };

  // Clear Output and Terminal Execution Logs
  const handleClearOutput = () => {
    setTerminalOutput("");
    setExecutionDetails(null);
    setSmartError(null);
    setLatestGraph(null);
    setIsClearSuccess(true);
    setTimeout(() => setIsClearSuccess(false), 2000);
  };

  // Reset Code
  const handleResetCode = () => {
    if (confirm("Reset editor code to Data Stride default starter template?")) {
      setCode(DEFAULT_STARTER_CODE);
      if (editorRef.current) {
        editorRef.current.setValue(DEFAULT_STARTER_CODE);
      }
      setTerminalOutput("Code reset to default starter template.");
      setSmartError(null);
      setLatestGraph(null);
    }
  };

  // Download Plot Image
  const handleDownloadPlot = () => {
    if (!latestGraph) return;
    if (latestGraph.type === "matplotlib") {
      const link = document.createElement("a");
      link.href = `data:image/png;base64,${latestGraph.data}`;
      link.download = `datastride_chart_${Date.now()}.png`;
      link.click();
    } else {
      alert("Interactive Plotly charts can also be exported using the camera icon in the chart toolbar.");
    }
  };

  // Sidebar Quick Filter & Search State
  const [datasetSearchTerm, setDatasetSearchTerm] = useState("");
  const [sidebarCatFilter, setSidebarCatFilter] = useState("All");

  const allDatasets = [...customDatasets, ...LAB_DATASETS];

  // Filtered datasets for the left sidebar explorer
  const filteredSidebarDatasets = allDatasets.filter((ds) => {
    const q = datasetSearchTerm.toLowerCase().trim();
    const matchSearch = !q || ds.name.toLowerCase().includes(q) || ds.category.toLowerCase().includes(q);
    
    let matchCat = true;
    if (sidebarCatFilter !== "All") {
      if (sidebarCatFilter === "ML") matchCat = ds.category.toLowerCase().includes("class") || ds.category.toLowerCase().includes("machine");
      else if (sidebarCatFilter === "Health") matchCat = ds.category.toLowerCase().includes("health") || ds.name.toLowerCase().includes("diabetes");
      else if (sidebarCatFilter === "Retail") matchCat = ds.category.toLowerCase().includes("retail") || ds.name.toLowerCase().includes("sales");
      else if (sidebarCatFilter === "Finance") matchCat = ds.category.toLowerCase().includes("finance") || ds.name.toLowerCase().includes("market");
      else if (sidebarCatFilter === "Edu") matchCat = ds.category.toLowerCase().includes("edu") || ds.name.toLowerCase().includes("student");
    }

    return matchSearch && matchCat;
  });

  // Handler when selecting a dataset from the Dataset Library component
  const handleLibrarySelectDataset = (item: DatasetItem, autoRunHead: boolean = true) => {
    // Convert DatasetItem to PreloadedDataset
    const newDs: PreloadedDataset = {
      id: item.id,
      name: item.name,
      category: item.category,
      description: item.description,
      csvData: item.csvData || (item as any).csvText || `id,value\n1,100\n2,200\n3,300`,
      rows: item.rows,
      cols: item.cols,
      binaryData: item.binaryData,
      isExcel: item.isExcel
    };

    setSelectedDs(newDs);
    setIsDatasetLibraryOpen(false);
    setTerminalOutput(`Mounted '${item.name}' into Python runtime as 'df'. (${item.rows || 'Sample'} rows × ${item.cols || 'Sample'} columns)`);
    setExecutionDetails(null);
    setSmartError(null);
    setLatestGraph(null);

    if (autoRunHead) {
      setCode(`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

print("=== Dataset Overview ===")
print(f"Shape: {df.shape[0]} rows x {df.shape[1]} columns")

print("\\n--- Column Names & Data Types ---")
print(df.dtypes)

print("\\n--- First 5 Rows ---")
print(df.head())

print("\\n--- Summary Statistics ---")
print(df.describe(include='all'))
`);
    }
  };

  return (
    <div className="space-y-4 text-[#14213D] dark:text-[#F1F5F9] font-sans pb-16 selection:bg-[#0A84E3] selection:text-white">
      
      {/* ======================================================== */}
      {/* 1. CODE LAB TOP BAR (Clean, Minimal, Premium)           */}
      {/* ======================================================== */}
      <div className="bg-white dark:bg-[#111C2E] px-5 py-4 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Left Side: Title & Status */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#EAF5FF] dark:bg-[#102A46] border border-[#0A84E3]/20 dark:border-[#168CF0]/30 rounded-xl text-[#0756B8] dark:text-[#3BA0FF] shadow-2xs">
            <FlaskConical className="h-5 w-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                AI Coding Lab
              </h1>
              <span className="text-[10px] font-mono font-bold bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] px-2 py-0.5 rounded-md border border-[#0A84E3]/20">
                Python 3.11
              </span>
            </div>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              Run interactive Python analysis and generate real-time visualizations.
            </p>
          </div>
        </div>

        {/* Right Side: Active Dataset Selector & Upload */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsDatasetLibraryOpen(true)}
            className="px-3.5 py-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#14213D] dark:text-white hover:text-[#0A84E3] text-xs font-bold rounded-xl border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3]/40 flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
            title="Search dataset library or switch active dataset"
          >
            <Search className="h-3.5 w-3.5 text-[#0A84E3]" />
            <span className="truncate max-w-[140px] sm:max-w-[200px]">{selectedDs.name}</span>
            <span className="text-[9px] bg-[#0A84E3] text-white px-1.5 py-0.5 rounded font-mono font-bold">
              df
            </span>
          </button>

          <label 
            className="p-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#526B8A] dark:text-[#CBD5E1] hover:text-[#0A84E3] rounded-xl border border-[#DCE8F5] dark:border-[#243650] flex items-center justify-center transition-all cursor-pointer shadow-2xs" 
            title="Upload CSV or Excel file"
          >
            <Upload className="h-4 w-4" />
            <input 
              ref={fileInputRef} 
              type="file" 
              accept=".csv, .xlsx, .xls" 
              onChange={handleFileUpload} 
              className="hidden" 
            />
          </label>
        </div>
      </div>

      {uploadError && (
        <DatasetUploadErrorCard
          onChooseAnother={() => {
            setUploadError(false);
            fileInputRef.current?.click();
          }}
        />
      )}

      {/* ======================================================== */}
      {/* 2. PRIMARY ACTION BAR (Run, Examples, Reset, Mentor)    */}
      {/* ======================================================== */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#111C2E] p-3 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs">
        
        {/* Left Actions: Run, Preset Examples, Reset */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Run Code Primary Action */}
          <button
            onClick={runCode}
            disabled={executing}
            className="min-h-[40px] px-5 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] active:bg-[#054394] text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
            title="Execute Python Code (Ctrl + Enter)"
          >
            {executing ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <Play className="h-4 w-4 fill-current text-white" />
            )}
            <span>{executing ? "Running Code..." : "Run Code"}</span>
            <kbd className="hidden sm:inline-block ml-1.5 text-[9px] font-mono bg-white/20 px-1.5 py-0.5 rounded text-white font-semibold">
              ⌘↵
            </kbd>
          </button>

          {/* Load Example Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowExampleMenu(!showExampleMenu)}
              className="px-3 py-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-xs font-bold text-[#14213D] dark:text-white rounded-xl border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Code2 className="h-3.5 w-3.5 text-[#0A84E3]" />
              <span>Examples</span>
            </button>

            {showExampleMenu && (
              <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] rounded-2xl shadow-xl p-2 z-50 space-y-1">
                <div className="text-[10px] font-mono text-slate-500 dark:text-[#A8B7CC] px-2 py-1 uppercase border-b border-[#DCE8F5] dark:border-[#243650] mb-1 font-bold">
                  Preset Scripts
                </div>
                {CODE_EXAMPLES.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCode(ex.code);
                      setShowExampleMenu(false);
                      setTerminalOutput(`Loaded '${ex.title}'. Click 'Run Code' to execute.`);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs text-[#14213D] dark:text-[#F1F5F9] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] font-medium transition-colors cursor-pointer"
                  >
                    {ex.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reset Code Action */}
          <button
            onClick={handleResetCode}
            className="px-3 py-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] rounded-xl border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1.5 transition-all cursor-pointer"
            title="Reset code template"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* AI Mentor Assistant Trigger */}
          <button
            onClick={() => setIsAiMentorOpen(true)}
            className="px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            title="Open AI Coding Mentor"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Mentor</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. MAIN WORKSPACE LAYOUT (Full-width, Focused IDE)      */}
      {/* ======================================================== */}
      <div className="w-full space-y-4">
        
        {/* ========================================== */}
        {/* MAIN COLUMN: CODE EDITOR & RESULTS STAGE   */}
        {/* ========================================== */}
        <div className="w-full space-y-4">
          
          {/* CODE EDITOR CONTAINER - Clean, Light, Premium */}
          <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] overflow-hidden shadow-xs">
            {/* Editor Header Bar */}
            <div className="flex flex-wrap items-center justify-between bg-[#F8FBFF] dark:bg-[#16243A] px-3.5 py-2 border-b border-[#DCE8F5] dark:border-[#243650] text-xs gap-2">
              <div className="flex items-center gap-2">
                <FileCode2 className="h-4 w-4 text-[#0A84E3]" />
                <span className="font-extrabold text-[#14213D] dark:text-white font-mono">script.py</span>
                <span className="text-[10px] font-mono text-slate-400">
                  • {autoSaveStatus === "saved" ? "Saved" : "Saving..."}
                </span>
              </div>

              {/* Editor Header Actions */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {/* Mobile Quick Run Code Button */}
                <button
                  onClick={runCode}
                  disabled={executing}
                  className="sm:hidden px-3 py-1 bg-[#0A84E3] active:bg-[#0756B8] text-white font-extrabold text-xs rounded-lg flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-70"
                  title="Run Python Script"
                >
                  {executing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{executing ? "Running..." : "Run"}</span>
                </button>

                {/* Copy All Code Button (One-tap copy for mobile phones) */}
                <button
                  onClick={handleCopyAllCode}
                  className={`px-2.5 sm:px-3 py-1 text-[11px] rounded-lg border font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isCopyCodeSuccess
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700 shadow-2xs"
                      : "bg-white dark:bg-[#111C2E] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                  title="Copy Entire Code Script to Clipboard"
                >
                  {isCopyCodeSuccess ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{isCopyCodeSuccess ? "Copied ✓" : "Copy All"}</span>
                </button>

                {/* Format Code */}
                <button
                  onClick={handleFormatCode}
                  className={`px-2.5 sm:px-3 py-1 text-[11px] rounded-lg border font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isFormatSuccess
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700 shadow-2xs"
                      : "bg-white dark:bg-[#111C2E] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                  title="Auto-format Python Code (PEP 8 standard spacing and indentation)"
                >
                  {isFormatSuccess ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Code2 className="h-3.5 w-3.5" />}
                  <span>{isFormatSuccess ? "Formatted ✓" : "Format"}</span>
                </button>

                {/* Clear Output / Logs */}
                <button
                  onClick={handleClearOutput}
                  className={`px-2.5 sm:px-3 py-1 text-[11px] rounded-lg border font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isClearSuccess
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700 shadow-2xs"
                      : "bg-white dark:bg-[#111C2E] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                  title="Clear Output Console and Terminal Logs"
                >
                  {isClearSuccess ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Trash2 className="h-3.5 w-3.5" />}
                  <span>{isClearSuccess ? "Logs Cleared ✓" : "Clear Logs"}</span>
                </button>
              </div>
            </div>

            {/* Monaco Python Editor - Dynamic Light vs Dark Theme */}
            <div className="h-[360px] bg-white dark:bg-[#111C2E]">
              <Editor
                height="100%"
                defaultLanguage="python"
                theme={isDark ? "vs-dark" : "vs"}
                value={code}
                onMount={(editor) => {
                  editorRef.current = editor;
                }}
                onChange={(val) => setCode(val || "")}
                options={{
                  fontSize: 13.5,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  lineNumbers: "on",
                  autoIndent: "full",
                  tabSize: 4,
                  padding: { top: 12, bottom: 12 },
                  smoothScrolling: true,
                  renderLineHighlight: "all",
                  wordWrap: "on"
                }}
              />
            </div>
          </div>

          {/* ======================================================== */}
          {/* 4. UNIFIED RESULTS AREA (OUTPUT + VISUALIZATION TABS)    */}
          {/* ======================================================== */}
          <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] p-4 space-y-3 shadow-xs">
            
            {/* Tabs Header */}
            <div className="flex items-center justify-between border-b border-[#DCE8F5] dark:border-[#243650] pb-2.5">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveResultsTab("output")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeResultsTab === "output"
                      ? "bg-[#0A84E3] text-white shadow-xs"
                      : "bg-[#F8FBFF] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-white"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Output</span>
                  {smartError && (
                    <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                  )}
                </button>

                <button
                  onClick={() => setActiveResultsTab("visualization")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeResultsTab === "visualization"
                      ? "bg-[#0A84E3] text-white shadow-xs"
                      : "bg-[#F8FBFF] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-white"
                  }`}
                >
                  <BarChart2 className="h-3.5 w-3.5" />
                  <span>Visualization</span>
                  {latestGraph && (
                    <span className="text-[9px] font-mono bg-emerald-500 text-white px-1.5 py-0.1 rounded-full font-bold">
                      1
                    </span>
                  )}
                </button>
              </div>

              {/* Action buttons on tab header */}
              {activeResultsTab === "output" && !smartError && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(terminalOutput);
                      setCopiedOutput(true);
                      setTimeout(() => setCopiedOutput(false), 2000);
                    }}
                    className="px-2.5 py-1 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[11px] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] rounded-lg border border-[#DCE8F5] dark:border-[#243650] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                    title="Copy output text"
                  >
                    {copiedOutput ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedOutput ? "Copied" : "Copy"}</span>
                  </button>
                  <button
                    onClick={handleClearOutput}
                    className="px-2.5 py-1 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[11px] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0756B8] dark:hover:text-[#3BA0FF] rounded-lg border border-[#DCE8F5] dark:border-[#243650] font-medium transition-colors cursor-pointer"
                    title="Clear console"
                  >
                    Clear
                  </button>
                </div>
              )}

              {activeResultsTab === "visualization" && latestGraph && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsExpandedPlotOpen(true)}
                    className="px-2.5 py-1 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[11px] text-[#0756B8] dark:text-[#3BA0FF] rounded-lg border border-[#DCE8F5] dark:border-[#243650] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Expand</span>
                  </button>
                  <button
                    onClick={handleDownloadPlot}
                    className="px-2.5 py-1 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[11px] text-[#526B8A] dark:text-[#A8B7CC] rounded-lg border border-[#DCE8F5] dark:border-[#243650] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Download className="h-3 w-3" />
                    <span>PNG</span>
                  </button>
                  <button
                    onClick={() => setLatestGraph(null)}
                    className="px-2.5 py-1 bg-rose-50 dark:bg-[#16243A] hover:bg-rose-100 text-[11px] text-rose-600 dark:text-rose-400 rounded-lg border border-rose-200 dark:border-[#243650] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear</span>
                  </button>
                </div>
              )}
            </div>

            {/* TAB CONTENT 1: OUTPUT CONSOLE - Crisp, Light, High Readability with STDOUT/STDERR/RESULT separation */}
            {activeResultsTab === "output" && (
              <div className="space-y-3">
                {smartError ? (
                  <div className="space-y-3">
                    {executionDetails && executionDetails.stdout && (
                      <div className="p-3.5 rounded-xl border bg-[#F8FAFC] dark:bg-[#0B1220] border-[#E2E8F0] dark:border-[#243650] shadow-2xs font-mono text-xs">
                        <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            STDOUT (Prior Output)
                          </span>
                          <span className="text-slate-400 font-normal lowercase">output before exception</span>
                        </div>
                        <div className="whitespace-pre-wrap text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                          {executionDetails.stdout}
                        </div>
                      </div>
                    )}
                    <PythonExecutionErrorDisplay
                      errorMessage={smartError.possibleCause || smartError.errorName}
                      relevantLine={smartError.rawLine || "Line 1"}
                      aiExplanation={smartError.explanation}
                      suggestedStep={smartError.suggestedFix}
                    />
                  </div>
                ) : executionDetails && executionDetails.hasOutput ? (
                  <div className="space-y-3 font-mono text-xs">
                    {/* STDOUT - Output from print() */}
                    {executionDetails.stdout ? (
                      <div className="p-4 rounded-xl border bg-[#F8FAFC] dark:bg-[#0B1220] border-[#E2E8F0] dark:border-[#243650] shadow-2xs">
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            STDOUT
                          </span>
                          <span className="text-slate-400 dark:text-slate-500 font-normal lowercase">standard output</span>
                        </div>
                        <div className="whitespace-pre-wrap text-[#1E293B] dark:text-[#E2E8F0] font-mono leading-relaxed selection:bg-blue-100 dark:selection:bg-blue-900">
                          {executionDetails.stdout}
                        </div>
                      </div>
                    ) : null}

                    {/* STDERR - Warnings or Python stderr */}
                    {executionDetails.stderr ? (
                      <div className="p-4 rounded-xl border bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50 shadow-2xs">
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-amber-200/70 dark:border-amber-800/60 text-[10px] uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            STDERR
                          </span>
                          <span className="text-amber-600/70 dark:text-amber-400/70 font-normal lowercase">runtime warnings</span>
                        </div>
                        <div className="whitespace-pre-wrap text-amber-900 dark:text-amber-200 font-mono leading-relaxed">
                          {executionDetails.stderr}
                        </div>
                      </div>
                    ) : null}

                    {/* RESULT - Evaluated Expression (e.g. df.head(), 10+20) */}
                    {executionDetails.result ? (
                      <div className="p-4 rounded-xl border bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/50 shadow-2xs">
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-blue-200/70 dark:border-blue-800/60 text-[10px] uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            RESULT
                          </span>
                          <span className="text-blue-500/70 dark:text-blue-400/70 font-normal lowercase">evaluated expression</span>
                        </div>
                        <div className="whitespace-pre-wrap text-blue-950 dark:text-blue-100 font-mono leading-relaxed">
                          {executionDetails.result}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl font-mono text-xs leading-relaxed min-h-[140px] max-h-[260px] overflow-y-auto whitespace-pre-wrap border bg-[#F8FAFC] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#E2E8F0] border-[#E2E8F0] dark:border-[#243650] font-medium shadow-2xs">
                    {terminalOutput ? (
                      terminalOutput
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500 italic font-mono">
                        Terminal logs cleared. Write your code and click 'Run Code' (or press Ctrl+Enter) to execute live.
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 2: VISUALIZATION RENDERING */}
            {activeResultsTab === "visualization" && (
              <div>
                {latestGraph ? (
                  <div className="p-4 bg-[#F8FBFF] dark:bg-[#0B1220] rounded-xl border border-[#DCE8F5] dark:border-[#243650] flex items-center justify-center min-h-[260px]">
                    {latestGraph.type === "matplotlib" ? (
                      <img
                        src={`data:image/png;base64,${latestGraph.data}`}
                        alt="Python Generated Plot"
                        className="max-h-[320px] object-contain rounded-xl shadow-md"
                      />
                    ) : (
                      <PlotlyGraph plotlyData={latestGraph.data} />
                    )}
                  </div>
                ) : (
                  <div className="p-10 text-center bg-[#F8FBFF] dark:bg-[#0B1220] rounded-xl border border-dashed border-[#DCE8F5] dark:border-[#243650] text-xs space-y-1.5">
                    <BarChart2 className="h-8 w-8 mx-auto text-[#0A84E3]/60 mb-2" />
                    <p className="font-extrabold text-[#14213D] dark:text-white">No visualization yet</p>
                    <p className="text-[11px] text-[#526B8A] dark:text-[#A8B7CC]">
                      Run a chart-producing Python command (using Matplotlib, Seaborn, or Plotly) to render the output here.
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 5. EXPANDED PLOT LIGHTBOX MODAL                         */}
      {/* ======================================================== */}
      {isExpandedPlotOpen && latestGraph && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] p-6 rounded-3xl max-w-4xl w-full space-y-4 relative shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCE8F5] dark:border-[#243650] pb-3">
              <h3 className="font-extrabold text-base text-[#14213D] dark:text-white">Full Expanded Visualization</h3>
              <button
                onClick={() => setIsExpandedPlotOpen(false)}
                className="p-1 hover:bg-[#F8FBFF] dark:hover:bg-[#16243A] rounded-lg text-slate-400 hover:text-black dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex justify-center p-4 bg-[#F8FBFF] dark:bg-[#0B1220] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] max-h-[70vh] overflow-auto">
              {latestGraph.type === "matplotlib" ? (
                <img
                  src={`data:image/png;base64,${latestGraph.data}`}
                  alt="Expanded Plot"
                  className="max-h-[65vh] object-contain rounded-xl"
                />
              ) : (
                <PlotlyGraph plotlyData={latestGraph.data} />
              )}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={handleDownloadPlot}
                className="px-4 py-2 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md shadow-[#0A84E3]/20"
              >
                <Download className="h-4 w-4" />
                <span>Download Image</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. DATASET LIBRARY DRAWER / MODAL                       */}
      {/* ======================================================== */}
      {isDatasetLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-[#F8FBFF] dark:bg-[#0B1220] border border-[#DCE8F5] dark:border-[#243650] rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            
            {/* Top Modal Close Header */}
            <div className="p-4 bg-white dark:bg-[#111C2E] border-b border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-[#0A84E3]" />
                <span className="font-extrabold text-sm text-[#14213D] dark:text-white uppercase font-mono">
                  Data Stride Dataset Hub
                </span>
              </div>

              <button
                onClick={() => setIsDatasetLibraryOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#16243A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body Container with DatasetLibrary */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <DatasetLibrary
                activeDatasetId={selectedDs.id}
                onSelectDataset={(ds) => handleLibrarySelectDataset(ds, true)}
                onClose={() => setIsDatasetLibraryOpen(false)}
              />
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. AI CODING MENTOR DRAWER / CHAT MODAL                 */}
      {/* ======================================================== */}
      {isAiMentorOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-end p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#F8FBFF] dark:bg-[#0B1220] border border-[#DCE8F5] dark:border-[#243650] rounded-3xl max-w-md w-full h-[90vh] flex flex-col overflow-hidden shadow-2xl relative animate-in slide-in-from-right duration-200">
            
            {/* Top Modal Close Header */}
            <div className="p-4 bg-white dark:bg-[#111C2E] border-b border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#0A84E3]" />
                <div>
                  <h3 className="font-extrabold text-sm text-[#14213D] dark:text-white font-mono">
                    AI Coding Mentor
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-[#A8B7CC]">
                    Context-aware guidance for {selectedDs.name}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAiMentorOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#16243A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {aiMentorChat.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "ml-8 bg-[#0A84E3] text-white rounded-br-xs font-sans"
                      : "mr-4 bg-white dark:bg-[#111C2E] text-[#14213D] dark:text-slate-200 border border-[#DCE8F5] dark:border-[#243650] rounded-bl-xs font-sans shadow-2xs"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {isAiMentorLoading && (
                <div className="mr-6 p-3 rounded-2xl bg-white dark:bg-[#111C2E] text-xs text-slate-500 italic flex items-center gap-2 border border-[#DCE8F5] dark:border-[#243650]">
                  <div className="h-2 w-2 bg-[#0A84E3] rounded-full animate-ping" />
                  <span>Thinking...</span>
                </div>
              )}
            </div>

            {/* Dynamic Suggestion Chips */}
            <div className="p-3 bg-white dark:bg-[#111C2E] border-t border-[#DCE8F5] dark:border-[#243650] space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {aiMentorSuggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendAiMentor(sug)}
                    disabled={isAiMentorLoading}
                    className="text-[11px] font-semibold bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] px-2.5 py-1 rounded-lg border border-[#DCE8F5] dark:border-[#243650] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {sug}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={aiMentorQuery}
                  onChange={(e) => setAiMentorQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendAiMentor()}
                  placeholder="Ask about pandas code, errors, or plots..."
                  className="flex-1 px-3 py-2 rounded-xl text-xs border border-[#DCE8F5] dark:border-[#243650] bg-[#F8FBFF] dark:bg-[#0B1220] text-[#14213D] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#0A84E3]"
                />
                <button
                  onClick={() => handleSendAiMentor()}
                  disabled={isAiMentorLoading}
                  className="p-2 rounded-xl bg-[#0A84E3] hover:bg-[#0756B8] text-white cursor-pointer transition-colors disabled:opacity-50"
                  title="Send"
                >
                  <Sparkles className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
