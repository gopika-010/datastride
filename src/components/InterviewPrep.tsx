import React, { useState, useEffect } from "react";
import { 
  UserCheck, 
  BookOpen, 
  Terminal, 
  Database, 
  BrainCircuit, 
  BarChart2, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Play, 
  ChevronRight, 
  Send, 
  Trophy, 
  Lightbulb, 
  Code2, 
  Clock, 
  Cpu,
  ArrowRight,
  RotateCcw
} from "lucide-react";
import { User as UserType } from "../types";
import ConceptReview3D, { RevisionConcept } from "./ConceptReview3D";

interface InterviewPrepProps {
  user: UserType | null;
  onUserUpdate: (updatedUser: UserType) => void;
}

export type MainArea = "mock_interviews" | "concept_review" | "technical_challenges";

// ==================== MOCK INTERVIEW TYPES & DATA ====================
export type MockTrackId = "python_dev" | "sql_querying" | "data_analyst" | "data_science" | "ml_engineer";

export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: "Core" | "Intermediate" | "Advanced";
  thinkingClue: string;
  talkingPoints: string[];
  followUpProbe: string;
  sampleStrongResponse: string;
}

export interface MockInterviewTrack {
  id: MockTrackId;
  title: string;
  roleTitle: string;
  icon: React.ComponentType<any>;
  accentColor: string;
  shortDesc: string;
  estimatedMinutes: number;
  questions: InterviewQuestion[];
}

const MOCK_TRACKS: MockInterviewTrack[] = [
  {
    id: "python_dev",
    title: "Python Interview",
    roleTitle: "Python & Data Engineer",
    icon: Terminal,
    accentColor: "bg-[#172033] text-[#60A5FA] border-[#263449]",
    shortDesc: "High-yield interview scenarios on Python data structures, memory management, GIL, mutability, and vectorized operations.",
    estimatedMinutes: 20,
    questions: [
      {
        id: "py_q1",
        question: "Can you explain the difference between a List and a Tuple in Python, and when would you choose one over the other in a data pipeline?",
        category: "Data Structures",
        difficulty: "Core",
        thinkingClue: "Focus on mutability, memory allocation efficiency, and semantic guarantees for fixed schemas.",
        talkingPoints: [
          "Lists are mutable (can add/remove elements), stored in dynamic over-allocated arrays.",
          "Tuples are immutable (fixed length and values), with lighter memory footprint and faster iteration.",
          "Tuples can be used as dictionary keys if they contain hashable types; lists cannot.",
          "In data pipelines, use Tuples for immutable row tuples or fixed records, and Lists for dynamic buffering."
        ],
        followUpProbe: "How does Python handle memory allocation when appending elements to a list under the hood?",
        sampleStrongResponse: "Lists are mutable sequence types with dynamic resizing, whereas Tuples are immutable and memory-efficient. I prefer Tuples for fixed database records or key pairs to guarantee data integrity and optimize memory usage."
      },
      {
        id: "py_q2",
        question: "How do Python's Global Interpreter Lock (GIL) and multiprocessing affect CPU-bound vs I/O-bound data processing tasks?",
        category: "Concurrency & Performance",
        difficulty: "Advanced",
        thinkingClue: "Distinguish thread execution bound by GIL from process memory isolation in multiprocessing.",
        talkingPoints: [
          "The GIL prevents multiple native threads from executing Python bytecodes concurrently in a single process.",
          "For I/O-bound tasks (API calls, DB queries), threading or asyncio releases GIL during wait state.",
          "For CPU-bound numerical tasks (data manipulation), use `multiprocessing` or C-extensions like NumPy/Pandas that bypass the GIL."
        ],
        followUpProbe: "What alternative concurrency paradigms would you use in Python for async network scraping?",
        sampleStrongResponse: "The GIL limits single-process threading to one core for Python execution. For I/O tasks like scraping, `asyncio` or `concurrent.futures.ThreadPoolExecutor` works great. For heavy numerical transformations, `multiprocessing` spawns distinct processes with independent GILs."
      },
      {
        id: "py_q3",
        question: "What is a Python Generator, how does `yield` work, and why is it crucial for streaming multi-gigabyte datasets?",
        category: "Memory & Generators",
        difficulty: "Intermediate",
        thinkingClue: "Contrast loading entire datasets into RAM with lazy evaluation and stream iterator evaluation.",
        talkingPoints: [
          "Generators produce items on demand using `yield` without loading the full collection into memory.",
          "They maintain state between execution calls, yielding control back to the caller.",
          "Lazy evaluation allows streaming giant CSV files line-by-line without causing Out-Of-Memory (OOM) errors."
        ],
        followUpProbe: "How would you chain multiple generator functions into an ETL pipeline?",
        sampleStrongResponse: "Generators use lazy evaluation via `yield` to stream data item-by-item rather than storing millions of rows in memory. This keeps RAM usage near O(1) constant when parsing large event logs."
      },
      {
        id: "py_q4",
        question: "Explain the concept of mutability in default arguments (e.g. `def process(data=[])`) and how to avoid subtle state bugs.",
        category: "Core Python & Mutability",
        difficulty: "Core",
        thinkingClue: "Default arguments are evaluated once when the function is defined, not upon execution call.",
        talkingPoints: [
          "Default function parameter expressions are bound when the function object is created.",
          "Reusing mutable defaults like `[]` or `{}` causes state leakage across subsequent function calls.",
          "The clean pattern is `def process(data=None): if data is None: data = []`."
        ],
        followUpProbe: "What is the result of inspect module inspections on mutable defaults?",
        sampleStrongResponse: "Default arguments are evaluated once at function definition time. Passing `data=[]` reuses the exact same list instance on every call. Using `data=None` and instantiating inside the body prevents unexpected side effects."
      }
    ]
  },
  {
    id: "sql_querying",
    title: "SQL Interview",
    roleTitle: "SQL & Data Engineer",
    icon: Database,
    accentColor: "bg-[#172033] text-[#60A5FA] border-[#263449]",
    shortDesc: "Window functions, CTEs, subqueries, indexing, execution plans, and group aggregations.",
    estimatedMinutes: 20,
    questions: [
      {
        id: "sql_q1",
        question: "What is the difference between `RANK()`, `DENSE_RANK()`, and `ROW_NUMBER()` window functions in SQL?",
        category: "Window Functions",
        difficulty: "Core",
        thinkingClue: "Consider how each function handles tie values in ordering.",
        talkingPoints: [
          "`ROW_NUMBER()` assigns strict sequential integers (1, 2, 3, 4) ignoring ties.",
          "`RANK()` assigns identical ranks for ties but skips subsequent rank numbers (1, 2, 2, 4).",
          "`DENSE_RANK()` assigns identical ranks for ties without skipping numbers (1, 2, 2, 3)."
        ],
        followUpProbe: "Which function would you use to find the top 3 highest-earning employees per department when salary ties exist?",
        sampleStrongResponse: "`ROW_NUMBER()` always produces distinct sequence numbers; `RANK()` leaves gaps after tied values; `DENSE_RANK()` maintains continuous integer sequences without skipping. I use `DENSE_RANK()` for competitive leaderboards where tied positions should not skip rank numbers."
      },
      {
        id: "sql_q2",
        question: "How do `WHERE` and `HAVING` clauses differ in SQL query execution order?",
        category: "Filtering & Execution Order",
        difficulty: "Core",
        thinkingClue: "Differentiate pre-aggregation row filtering from post-aggregation group filtering.",
        talkingPoints: [
          "`WHERE` filters individual raw rows BEFORE `GROUP BY` aggregation occurs.",
          "`HAVING` filters aggregated group summary rows AFTER `GROUP BY` calculation.",
          "`WHERE` cannot evaluate aggregate functions like `SUM()` or `COUNT()`; `HAVING` can."
        ],
        followUpProbe: "How does putting a filter in `WHERE` vs `HAVING` impact query execution performance?",
        sampleStrongResponse: "`WHERE` filters raw rows before grouping, reducing memory needed for aggregation. `HAVING` filters aggregated group results after grouping. Filtering early in `WHERE` improves query execution speed."
      },
      {
        id: "sql_q3",
        question: "Explain the difference between `INNER JOIN`, `LEFT JOIN`, `FULL OUTER JOIN`, and `CROSS JOIN`.",
        category: "Joins & Data Merging",
        difficulty: "Core",
        thinkingClue: "Map matching keys between left and right relations.",
        talkingPoints: [
          "`INNER JOIN` returns rows where matching keys exist in both tables.",
          "`LEFT JOIN` returns all rows from left table plus matching rows from right table (nulls for non-matches).",
          "`FULL OUTER JOIN` returns all records from both tables matching where possible.",
          "`CROSS JOIN` produces Cartesian product (N x M rows)."
        ],
        followUpProbe: "What risk occurs when performing a `LEFT JOIN` on a table with duplicate join key records?",
        sampleStrongResponse: "Inner joins retain matching intersection rows; left joins retain all left rows with null-padded right columns; cross joins create Cartesian products. Be cautious of duplicate join keys in left joins as they multiply output rows."
      }
    ]
  },
  {
    id: "data_analyst",
    title: "Data Analyst Interview",
    roleTitle: "Senior Data Analyst",
    icon: BarChart2,
    accentColor: "bg-[#172033] text-[#60A5FA] border-[#263449]",
    shortDesc: "Business metrics, conversion funnels, cohort analysis, and executive communication.",
    estimatedMinutes: 20,
    questions: [
      {
        id: "da_q1",
        question: "How would you analyze a sudden 15% drop in monthly active users (MAU) for an e-commerce platform?",
        category: "Root Cause Analysis",
        difficulty: "Intermediate",
        thinkingClue: "Structure your investigation top-down: data telemetry check, segmentation, external factors, funnel step breakdown.",
        talkingPoints: [
          "1. Data Integrity: Verify if logging/tracking pixels broke or ETL pipeline missed events.",
          "2. Segmentation: Segment MAU drop by region, device (iOS/Android/Web), app version, and user acquisition channel.",
          "3. Funnel Steps: Examine conversion funnel stages (login -> search -> cart -> checkout) to isolate drop-off point.",
          "4. External Factors: Check competitor promotions, seasonality, or recent app deployment release bugs."
        ],
        followUpProbe: "If the drop is isolated strictly to Android users on v4.2, what is your immediate recommendation?",
        sampleStrongResponse: "I start by verifying tracking logging health. Then I segment the drop across geography, platform, user tenure, and acquisition source. Finally, I audit the conversion funnel stages to pinpoint whether the issue is technical or behavioral."
      },
      {
        id: "da_q2",
        question: "What is Cohort Analysis, and how do you calculate retention rates over time?",
        category: "Customer Metrics & Cohorts",
        difficulty: "Intermediate",
        thinkingClue: "Define cohorts by shared signup time windows and track active activity over relative week/month intervals.",
        talkingPoints: [
          "Cohort Analysis groups users based on shared initial event date (e.g. Signup Month).",
          "Tracks retention rate over relative time periods (Month 0, Month 1, Month 2...).",
          "Calculated as (Active Users in Month N / Original Cohort Size) * 100%.",
          "Helps evaluate long-term product-market fit and impact of feature updates across user generations."
        ],
        followUpProbe: "How do you distinguish between product churn vs seasonal dormancy in cohort heatmaps?",
        sampleStrongResponse: "Cohort analysis tracks groups sharing a starting timestamp over relative intervals. Retention rate measures the percentage of initial cohort members remaining active in subsequent months, revealing long-term product engagement."
      }
    ]
  },
  {
    id: "data_science",
    title: "Data Science Interview",
    roleTitle: "Data Scientist",
    icon: BrainCircuit,
    accentColor: "bg-[#172033] text-[#60A5FA] border-[#263449]",
    shortDesc: "Machine learning algorithms, bias-variance tradeoff, imbalanced data, and model evaluation metrics.",
    estimatedMinutes: 25,
    questions: [
      {
        id: "ds_q1",
        question: "Explain the Bias-Variance Tradeoff and how it relates to model underfitting vs overfitting.",
        category: "Machine Learning Fundamentals",
        difficulty: "Core",
        thinkingClue: "Bias is systematic simplification error; Variance is sensitivity to training set fluctuations.",
        talkingPoints: [
          "High Bias (Underfitting): Model is overly simplistic and fails to capture underlying data patterns (high training and test error).",
          "High Variance (Overfitting): Model fits noise in training data and fails to generalize to unseen data (low training error, high test error).",
          "Optimal Model: Minimizes total error by balancing bias and variance via regularization, cross-validation, and hyperparameter tuning."
        ],
        followUpProbe: "How does increasing tree depth in Random Forest vs Gradient Boosting affect bias and variance differently?",
        sampleStrongResponse: "High bias leads to underfitting by oversimplifying relationships. High variance leads to overfitting by learning training noise. Managing hyperparameters like regularization and tree depth helps achieve optimal generalization."
      },
      {
        id: "ds_q2",
        question: "Why is Accuracy a misleading metric for imbalanced classification datasets (e.g., 99% negative fraud records)? What metrics should you use instead?",
        category: "Model Evaluation",
        difficulty: "Core",
        thinkingClue: "Mention Precision, Recall, F1-Score, and PR-AUC curve.",
        talkingPoints: [
          "Accuracy = (TP + TN) / Total. In 99% negative datasets, predicting all negative yields 99% accuracy while detecting 0% fraud.",
          "Precision: Out of all positive predictions, how many were actually positive? (TP / (TP + FP)). Reduces false alarms.",
          "Recall: Out of all actual positive cases, how many did the model catch? (TP / (TP + FN)). Minimizes missed fraud.",
          "F1-Score: Harmonic mean of Precision and Recall. PR-AUC evaluates performance across decision thresholds."
        ],
        followUpProbe: "In credit card fraud detection, would you optimize for higher Precision or higher Recall, and why?",
        sampleStrongResponse: "Accuracy is misleading on imbalanced data because a naive model predicting only the majority class scores high while missing all minority cases. Precision, Recall, F1-Score, and PR-AUC provide much better performance signals."
      }
    ]
  },
  {
    id: "ml_engineer",
    title: "MLOps Interview",
    roleTitle: "MLOps & Machine Learning Engineer",
    icon: Cpu,
    accentColor: "bg-[#172033] text-[#60A5FA] border-[#263449]",
    shortDesc: "Model drift monitoring, feature stores, batch vs real-time inference, and pipeline reliability.",
    estimatedMinutes: 25,
    questions: [
      {
        id: "ml_q1",
        question: "What is Data Drift vs Concept Drift in production ML models, and how do you monitor for them?",
        category: "Production ML & MLOps",
        difficulty: "Intermediate",
        thinkingClue: "Data drift = input distribution P(X) changes; Concept drift = relationship P(Y|X) changes.",
        talkingPoints: [
          "Data Drift (Covariate Shift): Distribution of input features changes over time (e.g. buyer demographics shift).",
          "Concept Drift: Statistical relationship between features and target variable changes (e.g. consumer spending behavior changes post-macro economic shift).",
          "Monitoring: Measure Population Stability Index (PSI) and Kolmogorov-Smirnov (KS) test on input distributions; track real-time prediction accuracy against ground truth feedback loops."
        ],
        followUpProbe: "How would you automate model retraining when PSI exceeds a 0.25 threshold?",
        sampleStrongResponse: "Data drift occurs when feature input distributions shift over time, whereas concept drift occurs when the mapping from features to target label changes. We monitor input statistical distributions using PSI and trigger retraining pipelines when metrics drift."
      }
    ]
  }
];

// ==================== CONCEPT REVIEW CARDS ====================
const CONCEPT_REVISION_CARDS: RevisionConcept[] = [
  {
    id: "rev_py",
    topic: "Python",
    title: "Python Interview Mastery",
    keyConcepts: [
      "Mutability vs Immutability (Lists vs Tuples vs Sets vs Dicts)",
      "Generators & Lazy Evaluation with yield for streaming data",
      "Global Interpreter Lock (GIL) & multiprocessing vs threading",
      "List/Dict Comprehensions and lambda/map/filter functions"
    ],
    frequentlyAskedTopics: [
      "Difference between `==` (value equality) and `is` (identity)",
      "Mutable default parameters (`def fn(a=[])`) and scope leakage",
      "`*args` and `**kwargs` parameter unpacking in decorators",
      "Memory efficiency: `sys.getsizeof()` and range vs list"
    ],
    commonMistakes: [
      "Using mutable objects as default function parameter values.",
      "Attempting multi-threaded CPU-heavy parallelism expecting multi-core speedup without multiprocessing.",
      "Modifying a list while iterating over it with a `for` loop."
    ],
    practicalTips: [
      "Always state time/space complexity (Big-O) when describing Python algorithm choices.",
      "Mention `itertools` and `collections.defaultdict` for clean, professional Python code."
    ]
  },
  {
    id: "rev_sql",
    topic: "SQL",
    title: "SQL & Relational Analytics",
    keyConcepts: [
      "Window functions: `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LEAD()`, `LAG()`",
      "CTEs (Common Table Expressions) vs Subqueries for query readability",
      "Grouping & Aggregations: `GROUP BY`, `HAVING` vs `WHERE`",
      "Joins: Inner, Left, Right, Full Outer, Cross & Self Joins"
    ],
    frequentlyAskedTopics: [
      "Finding N-th highest salary or top N records per department",
      "Handling NULL values in aggregations and `COUNT(*)` vs `COUNT(col)`",
      "B-Tree index mechanics and covering index optimizations",
      "Writing recursive CTEs for hierarchical organizational trees"
    ],
    commonMistakes: [
      "Using `WHERE` instead of `HAVING` to filter aggregated metrics.",
      "Forgetting that `COUNT(column)` ignores NULLs while `COUNT(*)` counts all rows.",
      "Creating Cartesian products by joining on non-unique keys without checking grain."
    ],
    practicalTips: [
      "Format SQL code cleanly with uppercase keywords and explicit aliases in interview whiteboarding.",
      "Mention execution plan inspection (`EXPLAIN ANALYZE`) when asked about slow queries."
    ]
  },
  {
    id: "rev_stats",
    topic: "Statistics",
    title: "Statistics & Hypothesis Testing",
    keyConcepts: [
      "Central Limit Theorem (CLT) & Sample Means distribution",
      "Null Hypothesis (H0) vs Alternative Hypothesis (H1)",
      "p-value interpretation and Significance level (Alpha = 0.05)",
      "Type I Error (False Positive) vs Type II Error (False Negative)"
    ],
    frequentlyAskedTopics: [
      "A/B testing sample size estimation and statistical power (1 - Beta)",
      "Z-test vs T-test applicability (known vs unknown population standard deviation)",
      "Confidence intervals and margin of error calculation",
      "Correlation vs Causation & Confounding variables"
    ],
    commonMistakes: [
      "Misinterpreting p-value as the probability that the null hypothesis is true.",
      "Stopping an A/B test early as soon as p < 0.05 without reaching required sample size (p-hacking).",
      "Confusing correlation coefficient (r) with regression slope."
    ],
    practicalTips: [
      "Frame statistical results in plain business terminology during interviews.",
      "Mention practical significance (effect size) alongside statistical significance."
    ]
  },
  {
    id: "rev_pandas",
    topic: "Pandas",
    title: "Pandas Data Manipulation",
    keyConcepts: [
      "Vectorized operations vs `.apply()` performance penalties",
      "Data alignment & Boolean indexing (`df[df['sales'] > 1000]`)",
      "Reshaping: `.pivot_table()`, `.melt()`, `.groupby().agg()`",
      "Handling missing values: `.fillna()`, `.dropna()`, `.interpolate()`"
    ],
    frequentlyAskedTopics: [
      "`loc[]` (label-based) vs `iloc[]` (integer index-based) slicing",
      "Merging (`pd.merge`) vs concatenating (`pd.concat`) DataFrames",
      "Optimizing memory usage using categoricals (`category` dtype)",
      "Method chaining and `.assign()` for clean pipelines"
    ],
    commonMistakes: [
      "Using `for` loops or `.iterrows()` over DataFrame rows instead of vectorized operations.",
      "Ignoring `SettingWithCopyWarning` when modifying slice views.",
      "Modifying DataFrames without assigning back (`df.dropna()` without `inplace=True` or `df = ...`)."
    ],
    practicalTips: [
      "Always check `.info()` and `.isna().sum()` first when inspecting new datasets.",
      "Demonstrate vectorization awareness by avoiding `.apply()` whenever built-in Pandas functions exist."
    ]
  },
  {
    id: "rev_numpy",
    topic: "NumPy",
    title: "NumPy Array Computing",
    keyConcepts: [
      "N-dimensional array (`ndarray`) contiguous memory layout",
      "Broadcasting rules across different array shapes",
      "Vectorized array arithmetic and universal functions (ufuncs)",
      "Slicing views vs copy operations"
    ],
    frequentlyAskedTopics: [
      "Broadcasting matrix dimension expansion (1xN with NxM)",
      "Matrix operations: dot product (`np.dot`), transpose (`.T`), matrix multiplication (`@`)",
      "Boolean indexing and masking (`arr[arr > 0]`)",
      "Array concatenation and reshaping (`np.reshape(-1, 1)`)"
    ],
    commonMistakes: [
      "Creating explicit Python loops over NumPy arrays.",
      "Misunderstanding array copying—modifying a sliced view alters original array data.",
      "Incompatible shape broadcasting attempts."
    ],
    practicalTips: [
      "Explain how contiguous C-memory storage enables SIMD acceleration.",
      "Use `@` operator for matrix multiplication instead of `np.dot` in modern Python."
    ]
  },
  {
    id: "rev_eda",
    topic: "EDA",
    title: "Exploratory Data Analysis",
    keyConcepts: [
      "Univariate, Bivariate, and Multivariate analysis steps",
      "Outlier detection using IQR (Interquartile Range) & Z-Scores",
      "Distribution symmetry, Skewness, and Kurtosis",
      "Data profiling: Missing value distribution & data type audit"
    ],
    frequentlyAskedTopics: [
      "How to treat missing data (Imputation vs Dropping vs Indicator variable)",
      "Transforming skewed features using Log or Box-Cox transformations",
      "Correlation matrix analysis and Multicollinearity checks (VIF)",
      "Handling data anomalies and data entry errors"
    ],
    commonMistakes: [
      "Dropping rows with missing values immediately without investigating missingness mechanism (MCAR vs MAR vs MNAR).",
      "Calculating correlation on non-linear relationships without visual scatter check (Anscombe's Quartet).",
      "Applying transformations to target variables without inverse transforming predictions."
    ],
    practicalTips: [
      "Always communicate your business hypothesis before starting exploratory steps.",
      "Describe EDA as storytelling—finding anomalies that reveal underlying business behavior."
    ]
  },
  {
    id: "rev_ml",
    topic: "Machine Learning",
    title: "Machine Learning Concepts",
    keyConcepts: [
      "Supervised vs Unsupervised vs Reinforcement Learning",
      "Bias-Variance Tradeoff & Regularization (L1 Lasso, L2 Ridge)",
      "Ensemble methods: Bagging (Random Forest) vs Boosting (XGBoost, LightGBM)",
      "Feature Scaling: Standardization (Z-Score) vs Normalization (MinMax)"
    ],
    frequentlyAskedTopics: [
      "Cross-validation techniques (Stratified K-Fold vs TimeSeriesSplit)",
      "Tree-based split criteria: Gini Impurity vs Entropy / Information Gain",
      "Handling class imbalance (SMOTE, Class Weights, Focal Loss)",
      "Model Interpretability: SHAP values & Feature Importance"
    ],
    commonMistakes: [
      "Data Leakage: Fitting feature scalers or imputers on full dataset before train/test split.",
      "Using accuracy metric on severe imbalanced datasets.",
      "Applying distance-based algorithms (KNN, SVM, K-Means) without feature scaling."
    ],
    practicalTips: [
      "Always split train/test before doing any data preprocessing to prevent data leakage.",
      "Explain model choices by balancing complexity with business interpretability requirements."
    ]
  },
  {
    id: "rev_vis",
    topic: "Visualization",
    title: "Data Visualization & Dashboard Design",
    keyConcepts: [
      "Chart selection framework: Comparison vs Distribution vs Composition vs Relationship",
      "Visual Encoding Hierarchy: Position > Length > Angle > Area > Color Hue",
      "Gestalt Principles of Visual Perception in dashboard layout",
      "Color theory: Sequential vs Diverging vs Categorical palettes"
    ],
    frequentlyAskedTopics: [
      "When to use Bar Chart vs Line Chart vs Scatter Plot",
      "Avoiding misleading visuals (truncated Y-axis, 3D pie charts)",
      "Designing executive dashboards with High-Level KPIs -> Drill-down details",
      "Accessibility: High contrast ratio and colorblind-safe palettes"
    ],
    commonMistakes: [
      "Using Pie charts with more than 4 slices.",
      "Truncating Y-axis on bar charts, distorting relative magnitude comparisons.",
      "Overloading dashboards with too many metrics without visual hierarchy."
    ],
    practicalTips: [
      "Remember the golden rule: Every chart must answer a specific business question.",
      "Use muted gray background neutrals and highlight key insights with single primary accent colors."
    ]
  }
];

// ==================== TECHNICAL CHALLENGES ====================
export interface TechChallenge {
  id: string;
  type: "SQL Query" | "Debug Python" | "Clean Dataset" | "Interpret Output";
  title: string;
  difficulty: "Core" | "Intermediate" | "Advanced";
  scenario: string;
  initialCodeOrText: string;
  solutionHint: string;
  expectedKeywords: string[];
  explanation: string;
}

const TECHNICAL_CHALLENGES: TechChallenge[] = [
  {
    id: "tc_sql_dense_rank",
    type: "SQL Query",
    title: "Rank Regional Sales with DENSE_RANK()",
    difficulty: "Intermediate",
    scenario: "Write a SQL query to return `employee_id`, `region`, `sales_amount`, and their `regional_rank` where the highest sales gets rank 1 within each region. Do not skip rank numbers when ties occur.",
    initialCodeOrText: `SELECT 
  employee_id,
  region,
  sales_amount,
  DENSE_RANK() OVER (PARTITION BY region ORDER BY sales_amount DESC) AS regional_rank
FROM sales_records;`,
    solutionHint: "Use DENSE_RANK() OVER (PARTITION BY region ORDER BY sales_amount DESC)",
    expectedKeywords: ["DENSE_RANK", "PARTITION BY", "ORDER BY", "OVER"],
    explanation: "DENSE_RANK() partitions rows by region and ranks sales descending without leaving gap numbers on ties."
  },
  {
    id: "tc_py_debug_mutable",
    type: "Debug Python",
    title: "Fix Mutable Default Argument Bug",
    difficulty: "Core",
    scenario: "The function below retains previous customer orders across function calls. Fix the bug so each new customer gets a clean order history list by default.",
    initialCodeOrText: `def add_customer_order(order_id, customer_history=None):
    if customer_history is None:
        customer_history = []
    customer_history.append(order_id)
    return customer_history

# Verification:
print(add_customer_order("ORD-101")) # Expected ['ORD-101']
print(add_customer_order("ORD-102")) # Expected ['ORD-102']`,
    solutionHint: "Set customer_history=None in parameter definition and initialize customer_history = [] inside the body.",
    expectedKeywords: ["None", "if customer_history is None", "[]"],
    explanation: "Default arguments are evaluated once at definition. Replacing `[]` with `None` and instantiating inside prevents state retention."
  },
  {
    id: "tc_clean_pandas",
    type: "Clean Dataset",
    title: "Clean Dirty Currency Strings & Impute Nulls",
    difficulty: "Intermediate",
    scenario: "Clean a DataFrame 'df' where column 'revenue' contains string currency values like '$1,200.50' and missing values. Convert 'revenue' to numeric float and fill NaNs with column median.",
    initialCodeOrText: `# Clean revenue column
df['revenue'] = df['revenue'].astype(str).str.replace('$', '', regex=False).str.replace(',', '', regex=False).astype(float)
df['revenue'] = df['revenue'].fillna(df['revenue'].median())`,
    solutionHint: "Use .str.replace('[$,]', '', regex=True) and .astype(float), then .fillna(median).",
    expectedKeywords: ["replace", "astype", "fillna", "median"],
    explanation: "Stripping string symbols converts raw text into clean floats, enabling numerical aggregations and median imputation."
  },
  {
    id: "tc_interpret_pvalue",
    type: "Interpret Output",
    title: "Interpret A/B Test Logistic Regression & P-Value",
    difficulty: "Advanced",
    scenario: "An A/B test logistic regression model evaluates new checkout page variant B vs control page A. The coefficient for Variant B is +0.45 with p-value = 0.012 and 95% Confidence Interval [0.10, 0.80]. How would you interpret this result for executives?",
    initialCodeOrText: `# Executive Summary:
# 1. Statistical Significance: The p-value (0.012) is below 0.05 threshold.
# 2. Confidence Interval: The 95% interval [0.10, 0.80] is strictly positive.
# 3. Business Impact: Variant B increases conversion odds by approximately ~57% (exp(0.45) = 1.568).
# Recommendation: Roll out Variant B to 100% of user traffic.`,
    solutionHint: "Highlight statistical significance (p < 0.05), positive log-odds conversion impact (exp(0.45) ~ 1.57x odds ratio), and positive confidence interval.",
    expectedKeywords: ["statistically significant", "p-value", "confidence interval", "odds", "increase"],
    explanation: "Since p-value (0.012) is below 0.05 threshold and confidence interval is strictly positive, Variant B significantly increases conversion odds (~57% higher odds)."
  }
];

export function InterviewPrep({ user, onUserUpdate }: InterviewPrepProps) {
  // Navigation State
  const [activeArea, setActiveArea] = useState<MainArea>("mock_interviews");

  // AREA 1: Mock Interviews State
  const [selectedTrack, setSelectedTrack] = useState<MockInterviewTrack | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswerText, setUserAnswerText] = useState("");
  const [showThinkingClue, setShowThinkingClue] = useState(false);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
  const [activeFeedback, setActiveFeedback] = useState<{
    clarityScore: number;
    technicalScore: number;
    strengths: string;
    improvements: string;
    followUpProbe: string;
  } | null>(null);
  const [completedMockSessionsCount, setCompletedMockSessionsCount] = useState(user?.mockInterviewsCompleted || 0);

  // AREA 3: Technical Challenges State
  const [activeTechChallenge, setActiveTechChallenge] = useState<TechChallenge>(TECHNICAL_CHALLENGES[0]);
  const [techUserCode, setTechUserCode] = useState(TECHNICAL_CHALLENGES[0].initialCodeOrText);
  const [techFeedback, setTechFeedback] = useState<{ isSuccess: boolean; message: string } | null>(null);

  // Sync state if active track changes
  useEffect(() => {
    if (selectedTrack) {
      setCurrentQuestionIndex(0);
      setUserAnswerText("");
      setShowThinkingClue(false);
      setActiveFeedback(null);
    }
  }, [selectedTrack]);

  // Handle Mock Answer Submission
  const handleSubmitMockAnswer = () => {
    if (!userAnswerText.trim() || isSubmittingAnswer || !selectedTrack) return;

    setIsSubmittingAnswer(true);
    const q = selectedTrack.questions[currentQuestionIndex];

    setTimeout(() => {
      // Evaluate simulated response quality
      const words = userAnswerText.trim().split(/\s+/).length;
      const lengthBonus = Math.min(words / 30, 1);
      
      const clarity = Math.min(95, Math.floor(72 + lengthBonus * 18 + Math.random() * 8));
      const technical = Math.min(98, Math.floor(75 + lengthBonus * 20 + Math.random() * 5));

      setActiveFeedback({
        clarityScore: clarity,
        technicalScore: technical,
        strengths: `Good structured response! You clearly highlighted ${q.talkingPoints[0] || "core foundational principles"}.`,
        improvements: `To elevate your answer further, explicitly mention ${q.talkingPoints[1] || "key technical details, trade-offs, or Big-O complexity"}.`,
        followUpProbe: q.followUpProbe
      });

      setIsSubmittingAnswer(false);
    }, 600);
  };

  // Move to Next Question in Mock Interview
  const handleNextMockQuestion = () => {
    if (!selectedTrack) return;

    if (currentQuestionIndex + 1 < selectedTrack.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswerText("");
      setShowThinkingClue(false);
      setActiveFeedback(null);
    } else {
      // Finish Track Session
      const newCount = completedMockSessionsCount + 1;
      setCompletedMockSessionsCount(newCount);

      if (onUserUpdate && user) {
        onUserUpdate({
          ...user,
          xp: (user.xp || 0) + 50,
          mockInterviewsCompleted: newCount
        });
      }

      alert(`🎉 Congratulations! You completed the ${selectedTrack.title} session! +50 XP awarded.`);
      setSelectedTrack(null);
    }
  };

  // Verify Technical Challenge Code/Text
  const handleVerifyTechChallenge = () => {
    const current = activeTechChallenge;
    const lowerInput = techUserCode.toLowerCase();
    
    // Check if expected keywords exist in input
    const matchedCount = current.expectedKeywords.filter(kw => lowerInput.includes(kw.toLowerCase())).length;
    const isSuccess = matchedCount >= Math.ceil(current.expectedKeywords.length * 0.5);

    if (isSuccess) {
      setTechFeedback({
        isSuccess: true,
        message: `✔ Challenge Passed! ${current.explanation}`
      });
      if (onUserUpdate && user) {
        onUserUpdate({ ...user, xp: (user.xp || 0) + 20 });
      }
    } else {
      setTechFeedback({
        isSuccess: false,
        message: `⚠️ Missing key solution elements. Hint: ${current.solutionHint}`
      });
    }
  };

  return (
    <div className="space-y-6 text-[#14213D] dark:text-[#F1F5F9] font-sans pb-16 selection:bg-[#0A84E3] selection:text-white animate-fadeIn max-w-6xl mx-auto">
      
      {/* ==================== INTERVIEW LAB HEADER ==================== */}
      <div className="bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-[#EAF5FF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] rounded-2xl text-[#0A84E3] dark:text-[#3BA0FF]">
            <UserCheck className="h-8 w-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
                Interview Preparation
              </h1>
              <span className="text-[10px] font-mono bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Practice Lab
              </span>
            </div>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] mt-1 max-w-xl">
              Master technical interviews with interactive AI simulations, 3D concept revision, and hands-on coding tests.
            </p>
          </div>
        </div>

        {/* User Stats Quick Badge */}
        <div className="flex items-center gap-3 bg-[#F8FBFF] dark:bg-[#102A46]/40 px-4 py-2.5 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] self-start md:self-auto">
          <div className="p-2 bg-[#EAF5FF] dark:bg-[#102A46] rounded-xl text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono text-[#526B8A] dark:text-[#A8B7CC] font-bold block">Simulations Passed</span>
            <span className="text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">{completedMockSessionsCount} Completed</span>
          </div>
        </div>
      </div>

      {/* ==================== 3 CORE NAVIGATION TABS ==================== */}
      <div className="bg-white dark:bg-[#111C2E] p-1.5 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1.5 shadow-xs transition-colors">
        {[
          { id: "mock_interviews" as MainArea, label: "AI Mock Interview", icon: UserCheck, desc: "Interactive Simulator" },
          { id: "concept_review" as MainArea, label: "3D Concept Review", icon: BookOpen, desc: "3D Orbit Revision" },
          { id: "technical_challenges" as MainArea, label: "Live Coding Test", icon: Code2, desc: "Practical Exercises" }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeArea === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveArea(tab.id);
                setSelectedTrack(null);
              }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex-1 justify-center ${
                isActive 
                  ? "bg-[#0A84E3] text-white shadow-xs" 
                  : "text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] hover:bg-[#F8FBFF] dark:hover:bg-[#102A46]"
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#526B8A] dark:text-[#A8B7CC]"}`} />
              <div className="text-left">
                <span className="block leading-tight">{tab.label}</span>
                <span className={`text-[10px] font-normal hidden sm:block ${isActive ? "text-white/80" : "text-[#526B8A]/70 dark:text-[#A8B7CC]/70"}`}>
                  {tab.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* ==================== AREA 1: MOCK INTERVIEWS ==================== */}
      {activeArea === "mock_interviews" && (
        <div className="space-y-6">
          
          {!selectedTrack ? (
            /* TRACK SELECTION GRID */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-[#14213D] dark:text-[#F1F5F9] flex items-center gap-2">
                    <UserCheck className="h-5 w-5 text-[#0A84E3] dark:text-[#3BA0FF]" />
                    Select an Interview Track
                  </h2>
                  <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
                    Step into an AI interview room. Answer realistic domain questions and receive structured feedback on clarity and technical accuracy.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_TRACKS.map((track) => {
                  const Icon = track.icon;
                  return (
                    <div
                      key={track.id}
                      className="bg-white dark:bg-[#111C2E] p-5 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all flex flex-col justify-between space-y-4 shadow-xs group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="p-3 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650]">
                            <Icon className="h-6 w-6" />
                          </div>
                          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#F8FBFF] dark:bg-[#102A46] text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1 font-bold">
                            <Clock className="h-3 w-3 text-[#0A84E3] dark:text-[#3BA0FF]" />
                            ~{track.estimatedMinutes} mins
                          </span>
                        </div>

                        <div>
                          <h3 className="font-bold text-base text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] dark:group-hover:text-[#3BA0FF] transition-colors">
                            {track.title}
                          </h3>
                          <p className="text-[11px] font-mono text-[#0A84E3] dark:text-[#3BA0FF] mt-0.5">
                            Role: {track.roleTitle}
                          </p>
                        </div>

                        <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
                          {track.shortDesc}
                        </p>
                      </div>

                      <button
                        onClick={() => setSelectedTrack(track)}
                        className="w-full py-2.5 px-4 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>Start Simulation ({track.questions.length} Qs)</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ACTIVE MOCK INTERVIEW ROOM */
            <div className="bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-6 relative transition-colors">
              
              {/* Interview Room Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DCE8F5] dark:border-[#243650] pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] rounded-xl">
                    <selectedTrack.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#14213D] dark:text-[#F1F5F9]">{selectedTrack.title} Simulation</h2>
                    <span className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
                      Question {currentQuestionIndex + 1} of {selectedTrack.questions.length}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Progress Bar */}
                  <div className="w-32 bg-[#EAF5FF] dark:bg-[#102A46] h-2.5 rounded-full overflow-hidden border border-[#DCE8F5] dark:border-[#243650] hidden sm:block">
                    <div 
                      className="bg-[#0A84E3] h-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / selectedTrack.questions.length) * 100}%` }}
                    />
                  </div>

                  <button
                    onClick={() => setSelectedTrack(null)}
                    className="px-3 py-1.5 bg-[#F8FBFF] dark:bg-[#102A46] hover:bg-[#EAF5FF] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] rounded-xl border border-[#DCE8F5] dark:border-[#243650] transition-all cursor-pointer"
                  >
                    Exit Simulation
                  </button>
                </div>
              </div>

              {/* Current Question Display Card */}
              {(() => {
                const q = selectedTrack.questions[currentQuestionIndex];
                return (
                  <div className="space-y-6">
                    
                    {/* Interviewer Avatar & Question Box */}
                    <div className="bg-[#F8FBFF] dark:bg-[#102A46]/40 p-5 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] space-y-3 relative">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0A84E3] dark:bg-[#3BA0FF] animate-pulse" />
                          <span className="text-xs font-bold text-[#0A84E3] dark:text-[#3BA0FF] font-mono uppercase tracking-wider">
                            AI Senior Interviewer
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-[#111C2E] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] font-bold">
                          {q.category} • {q.difficulty}
                        </span>
                      </div>

                      <p className="text-base text-[#14213D] dark:text-[#F1F5F9] font-medium leading-relaxed pt-1">
                        "{q.question}"
                      </p>

                      {/* Think / Clue Button */}
                      <div className="pt-2 flex items-center justify-between">
                        <button
                          onClick={() => setShowThinkingClue(!showThinkingClue)}
                          className="text-xs font-bold text-[#0A84E3] dark:text-[#3BA0FF] hover:text-[#0756B8] flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Lightbulb className="h-4 w-4" />
                          <span>{showThinkingClue ? "Hide Thinking Framework" : "💡 Need a Structural Clue / Framework?"}</span>
                        </button>
                      </div>

                      {showThinkingClue && (
                        <div className="p-3.5 bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] rounded-xl text-xs text-[#526B8A] dark:text-[#A8B7CC] animate-fadeIn space-y-1">
                          <span className="font-bold text-[#0A84E3] dark:text-[#3BA0FF] block">Structural Clue:</span>
                          <p>{q.thinkingClue}</p>
                        </div>
                      )}
                    </div>

                    {/* Learner Answer Input Box */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#14213D] dark:text-[#F1F5F9] flex items-center justify-between">
                        <span>Your Answer Response:</span>
                        <span className="text-[10px] text-[#526B8A] dark:text-[#A8B7CC] font-mono">Type your structured response</span>
                      </label>

                      <textarea
                        rows={4}
                        value={userAnswerText}
                        onChange={(e) => setUserAnswerText(e.target.value)}
                        placeholder="Type your answer here... Be clear, structured, and mention key concepts or tradeoffs."
                        className="w-full bg-white dark:bg-[#102A46]/30 border border-[#DCE8F5] dark:border-[#243650] rounded-2xl p-4 text-xs text-[#14213D] dark:text-[#F1F5F9] placeholder-[#8CA0B8] focus:outline-none focus:border-[#0A84E3] leading-relaxed font-sans"
                      />

                      <div className="flex items-center justify-between pt-2">
                        <button
                          onClick={() => setUserAnswerText(q.sampleStrongResponse)}
                          className="text-xs text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0A84E3] dark:hover:text-[#3BA0FF] underline transition-colors cursor-pointer"
                        >
                          Fill Sample Strong Answer
                        </button>

                        <button
                          onClick={handleSubmitMockAnswer}
                          disabled={!userAnswerText.trim() || isSubmittingAnswer}
                          className="px-5 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] disabled:opacity-40 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                        >
                          {isSubmittingAnswer ? (
                            <span>Evaluating Response...</span>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              <span>Submit Answer for Feedback</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* AI Constructive Feedback Output */}
                    {activeFeedback && (
                      <div className="bg-[#F8FBFF] dark:bg-[#102A46]/40 p-5 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between border-b border-[#DCE8F5] dark:border-[#243650] pb-3">
                          <h4 className="font-bold text-sm text-[#0A84E3] dark:text-[#3BA0FF] flex items-center gap-2">
                            <Sparkles className="h-4 w-4" />
                            Constructive Interviewer Feedback
                          </h4>

                          <div className="flex items-center gap-3 text-xs font-mono font-bold">
                            <span className="text-[#0A84E3] dark:text-[#3BA0FF]">Clarity: {activeFeedback.clarityScore}%</span>
                            <span className="text-[#0A84E3] dark:text-[#3BA0FF]">Technical: {activeFeedback.technicalScore}%</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 bg-white dark:bg-[#111C2E] border border-emerald-300 dark:border-emerald-800/40 rounded-xl space-y-1">
                            <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" /> What Went Well:
                            </span>
                            <p className="text-[#526B8A] dark:text-[#A8B7CC]">{activeFeedback.strengths}</p>
                          </div>

                          <div className="p-3 bg-white dark:bg-[#111C2E] border border-amber-300 dark:border-amber-800/40 rounded-xl space-y-1">
                            <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                              <AlertCircle className="h-3.5 w-3.5" /> How to Elevate:
                            </span>
                            <p className="text-[#526B8A] dark:text-[#A8B7CC]">{activeFeedback.improvements}</p>
                          </div>
                        </div>

                        {/* Follow up Probe Question */}
                        <div className="p-3.5 bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] rounded-xl text-xs space-y-1">
                          <span className="font-bold text-[#0A84E3] dark:text-[#3BA0FF] block">Follow-Up Probe Question:</span>
                          <p className="text-[#14213D] dark:text-[#F1F5F9] italic">"{activeFeedback.followUpProbe}"</p>
                        </div>

                        {/* Next Question Button */}
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={handleNextMockQuestion}
                            className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                          >
                            <span>Next Interview Question</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                      </div>
                    )}

                  </div>
                );
              })()}

            </div>
          )}

        </div>
      )}

      {/* ==================== AREA 2: CONCEPT REVIEW (3D ANIMATION) ==================== */}
      {activeArea === "concept_review" && (
        <ConceptReview3D concepts={CONCEPT_REVISION_CARDS} />
      )}

      {/* ==================== AREA 3: TECHNICAL CHALLENGES ==================== */}
      {activeArea === "technical_challenges" && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Challenge List Sidebar */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#14213D] dark:text-[#F1F5F9] flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#0A84E3] dark:text-[#3BA0FF]" />
                Select Practical Challenge
              </h3>

              <div className="space-y-2">
                {TECHNICAL_CHALLENGES.map((tc) => {
                  const isSelected = activeTechChallenge.id === tc.id;
                  return (
                    <button
                      key={tc.id}
                      onClick={() => {
                        setActiveTechChallenge(tc);
                        setTechUserCode(tc.initialCodeOrText);
                        setTechFeedback(null);
                      }}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                        isSelected 
                          ? "bg-[#EAF5FF] dark:bg-[#102A46] border-[#0A84E3] text-[#0A84E3] dark:text-[#3BA0FF] shadow-xs" 
                          : "bg-white dark:bg-[#111C2E] border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] text-[#526B8A] dark:text-[#A8B7CC]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-[#16243A] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] font-bold uppercase">
                          {tc.type}
                        </span>
                        <span className="text-[10px] text-[#526B8A] dark:text-[#A8B7CC] font-mono">{tc.difficulty}</span>
                      </div>
                      <h4 className="font-bold text-xs text-[#14213D] dark:text-[#F1F5F9] leading-snug">{tc.title}</h4>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Challenge Interactive Workspace */}
            <div className="lg:col-span-2 bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] space-y-5 shadow-xs transition-colors">
              <div className="border-b border-[#DCE8F5] dark:border-[#243650] pb-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] px-2.5 py-0.5 rounded-full border border-[#DCE8F5] dark:border-[#243650] font-bold">
                    {activeTechChallenge.type}
                  </span>
                  <h2 className="text-base font-bold text-[#14213D] dark:text-[#F1F5F9] mt-1">{activeTechChallenge.title}</h2>
                </div>
              </div>

              {/* Scenario Description */}
              <div className="p-4 bg-[#F8FBFF] dark:bg-[#102A46]/40 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-xs text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed space-y-1">
                <span className="font-bold text-[#0A84E3] dark:text-[#3BA0FF] block">Task Scenario:</span>
                <p className="text-[#14213D] dark:text-[#F1F5F9]">{activeTechChallenge.scenario}</p>
              </div>

              {/* Input Workspace Code/Text Editor */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#14213D] dark:text-[#F1F5F9] flex items-center justify-between">
                  <span>Your Code / Query Solution:</span>
                  <span className="text-[10px] font-mono text-[#526B8A] dark:text-[#A8B7CC]">Edit solution below</span>
                </label>

                <textarea
                  rows={8}
                  value={techUserCode}
                  onChange={(e) => setTechUserCode(e.target.value)}
                  className="w-full bg-[#0F172A] text-sky-300 border border-[#DCE8F5] dark:border-[#243650] rounded-2xl p-4 text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-[#0A84E3] leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => alert(`💡 Solution Clue: ${activeTechChallenge.solutionHint}`)}
                  className="text-xs text-[#0A84E3] dark:text-[#3BA0FF] hover:underline cursor-pointer font-bold flex items-center gap-1.5"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>View Solution Hint</span>
                </button>

                <button
                  onClick={handleVerifyTechChallenge}
                  className="px-5 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Verify Solution (+20 XP)</span>
                </button>
              </div>

              {/* Output Feedback */}
              {techFeedback && (
                <div className={`p-4 rounded-2xl border text-xs leading-relaxed animate-fadeIn ${
                  techFeedback.isSuccess 
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300" 
                    : "bg-amber-50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/40 text-amber-800 dark:text-amber-300"
                }`}>
                  <p className="font-bold">{techFeedback.message}</p>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default InterviewPrep;
