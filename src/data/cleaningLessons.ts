import { Lesson } from "../types/lessonTypes";

export const cleaningLessons: Lesson[] = [
  {
    id: "clean_importance",
    title: "1. Why Data Cleaning Matters",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Real-world data is rarely clean; it is often full of missing values, typos, duplicate entries, and incorrect formats. If you train models or create business reports using dirty data, your conclusions will be misleading and unreliable. In this lesson, you will learn why data cleaning is the most critical step in data science and how poor data quality impacts real-world decisions.",
    visualType: "data_cleaning",
    visualDescription: "Raw Dirty Data vs Cleaned Preprocessed Pipeline diagram.",
    exampleCode: `import pandas as pd\n\n# Messy dataset example\nraw_data = pd.DataFrame({\n    "Age": [25, None, 30, 200], # Missing value and outlier 200\n    "Income": ["$50,000", "$60,000", "70000", None]\n})\nprint("Messy Dataset:\\n", raw_data)`,
    tryItYourselfPrompt: "Inspect missing counts in raw_data using raw_data.isnull().sum() and store in 'null_counts'.",
    tryItYourselfStarter: `import pandas as pd\nraw_data = pd.DataFrame({"A": [1, None, 3], "B": [None, None, 2]})\nnull_counts = raw_data.isnull().sum()\nprint(null_counts)`,
    tryItYourselfAssertion: "assert null_counts['A'] == 1 and null_counts['B'] == 2, 'Check null_counts calculation!'",
    quickCheckQuestions: [
      {
        question: "Why is data cleaning considered the most crucial step in Data Science pipelines?",
        options: ["Because models automatically fail to train on any dataset", "Because dirty data produces biased, inaccurate, and untrustworthy analytical results", "Because it reduces storage size"],
        correctIdx: 1,
        explanation: "Flawed or dirty training data guarantees flawed decisions and inaccurate machine learning models."
      }
    ],
    keyTakeaways: [
      "Data cleaning directly dictates decision quality and model accuracy.",
      "Primary issues: missing values, duplicate records, incorrect types, and extreme outliers."
    ],
    mentorQuestion: "What business risks occur when an automated credit scoring model is trained on uncleaned, biased financial records?"
  },
  {
    id: "clean_quality",
    title: "2. Understanding Data Quality",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Understanding data quality means knowing how to measure the health and reliability of your dataset before running any analysis. High-quality data must be accurate, complete, consistent across systems, timely, and valid according to business rules. In this lesson, you will learn the five core pillars of data quality and how to perform an initial data health audit.",
    visualType: "data_cleaning",
    visualDescription: "5 Pillars of Data Quality Radar Chart.",
    exampleCode: `import pandas as pd\n\n# Audit dataset quality metrics\ndf = pd.DataFrame({"Email": ["user@test.com", "invalid-email", None]})\nprint("Total rows:", len(df))\nprint("Missing emails:", df["Email"].isnull().sum())\nprint("Valid email regex check:\\n", df["Email"].str.contains("@", na=False))`,
    tryItYourselfPrompt: "Check completeness by counting non-null entries using df.notnull().sum() into 'valid_counts'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"X": [10, None, 30]})\nvalid_counts = df.notnull().sum()\nprint(valid_counts)`,
    tryItYourselfAssertion: "assert valid_counts['X'] == 2, 'valid_counts for X should be 2!'",
    quickCheckQuestions: [
      {
        question: "Which data quality dimension checks if all required values are present in a dataset?",
        options: ["Validity", "Completeness", "Timeliness", "Consistency"],
        correctIdx: 1,
        explanation: "Completeness measures the proportion of missing or null fields."
      }
    ],
    keyTakeaways: [
      "Data Quality rests on Accuracy, Completeness, Consistency, Timeliness, and Validity.",
      "Always perform a data audit before building models."
    ],
    mentorQuestion: "How can a dataset be 100% complete (no missing values) yet completely invalid?"
  },
  {
    id: "clean_missing",
    title: "3. Missing Values",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Missing values occur when survey respondents skip questions, sensors fail, or data gets lost during file transfers. In Pandas, missing data is usually represented as NaN or None, but it can also be hidden inside placeholders like -999 or empty text. In this lesson, you will learn how to detect missing values, calculate null percentages, and identify patterns in missing data.",
    visualType: "data_cleaning",
    visualDescription: "Missing Value Heatmap highlighter pinpointing null locations.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    "Score": [88, np.nan, 95, np.nan, 70],\n    "Feedback": ["Good", "OK", np.nan, "Excellent", np.nan]\n})\nprint("Missing Count Per Column:\\n", df.isnull().sum())\nprint("Percentage Missing:\\n", (df.isnull().sum() / len(df)) * 100)`,
    tryItYourselfPrompt: "Calculate missing value percentages for df into 'missing_pct'.",
    tryItYourselfStarter: `import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({"A": [1, np.nan, 3, np.nan]})\nmissing_pct = (df.isnull().sum() / len(df)) * 100\nprint(missing_pct)`,
    tryItYourselfAssertion: "assert missing_pct['A'] == 50.0, 'Missing percentage for A should equal 50.0%!'",
    quickCheckQuestions: [
      {
        question: "Which Pandas method returns a boolean DataFrame marking missing values as True?",
        options: [".isnull()", ".isna()", "Both .isnull() and .isna()", ".has_null()"],
        correctIdx: 2,
        explanation: "`.isnull()` and `.isna()` are identical aliases in Pandas."
      }
    ],
    keyTakeaways: [
      "Missing values in Pandas are represented by `np.nan` or `None`.",
      "Check null percentages across all dataset columns prior to cleaning."
    ],
    mentorQuestion: "Why might placeholder values like `-999` or `'N/A'` hide missing values from `.isnull()` checks?"
  },
  {
    id: "clean_handling_missing",
    title: "4. Handling Missing Values",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Once you find missing values, you need to decide whether to remove the affected rows or fill them in with estimated numbers. Dropping data can throw away valuable information, while imputing with the mean or median preserves your dataset size for analysis. In this lesson, you will learn when to drop missing records and when to fill them using strategies like median and mode imputation.",
    visualType: "data_cleaning",
    visualDescription: "Imputation Engine replacing NaNs with column median.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"Age": [22, np.nan, 30, 25, np.nan, 28]})\n\n# Impute missing values with median\nmedian_age = df["Age"].median()\ndf["Age_Imputed"] = df["Age"].fillna(median_age)\nprint(df)`,
    tryItYourselfPrompt: "Fill missing values in df['Salary'] with its mean value, storing in 'df_filled'.",
    tryItYourselfStarter: `import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({"Salary": [50000, np.nan, 70000]})\nmean_sal = df["Salary"].mean()\ndf["Salary_Filled"] = df["Salary"].fillna(mean_sal)\nprint(df)`,
    tryItYourselfAssertion: "assert df['Salary_Filled'].iloc[1] == 60000.0, 'Filled salary should equal mean 60000.0!'",
    quickCheckQuestions: [
      {
        question: "When is median imputation preferred over mean imputation?",
        options: ["When data contains severe outliers or skewed distributions", "When all values are calculated text strings", "Median imputation is never preferred"],
        correctIdx: 0,
        explanation: "Median is robust to extreme outliers, whereas mean is pulled heavily by extreme values."
      }
    ],
    keyTakeaways: [
      "Use `dropna()` when missing percentage is small (<5%) and randomly distributed.",
      "Use median imputation for skewed numerical features; mode for categorical features."
    ],
    mentorQuestion: "How does imputing missing values alter feature variance and correlation with other variables?"
  },
  {
    id: "clean_duplicates",
    title: "5. Duplicate Records",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Duplicate records happen when identical information is logged multiple times due to system glitches, repeated form submissions, or merged datasets. Keeping duplicate rows artificially inflates totals and gives models a distorted view of reality. In this lesson, you will learn how to identify duplicate rows and safely remove them using Pandas methods.",
    visualType: "data_cleaning",
    visualDescription: "Duplicate Record Deduplication Pipeline removing identical rows.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "ID": [101, 102, 101, 103],\n    "User": ["Alice", "Bob", "Alice", "Charlie"]\n})\nprint("Duplicate Count:", df.duplicated().sum())\n\nclean_df = df.drop_duplicates()\nprint("Cleaned DataFrame:\\n", clean_df)`,
    tryItYourselfPrompt: "Drop duplicates from df keeping the first occurrence into 'dedup_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"ID": [1, 1, 2], "Val": ["A", "A", "B"]})\ndedup_df = df.drop_duplicates()\nprint(dedup_df)`,
    tryItYourselfAssertion: "assert len(dedup_df) == 2, 'dedup_df should contain 2 rows!'",
    quickCheckQuestions: [
      {
        question: "Which method eliminates duplicate rows from a Pandas DataFrame?",
        options: [".remove_duplicates()", ".drop_duplicates()", ".clean_duplicates()", ".dedup()"],
        correctIdx: 1,
        explanation: "`.drop_duplicates()` removes duplicate rows based on specified subset columns."
      }
    ],
    keyTakeaways: [
      "Duplicate records artificially inflate metric counts and bias model training.",
      "Use `keep='first'` or `keep='last'` to specify retention rules."
    ],
    mentorQuestion: "Why can duplicate rows in a training set cause target label leakage during train/test split evaluation?"
  },
  {
    id: "clean_datatypes",
    title: "6. Incorrect Data Types",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Datasets frequently import numeric columns or dates as plain text strings, which prevents you from doing calculations or plotting trends. For example, revenue with currency symbols like $50,000 cannot be added up until it is cleaned and converted to a numeric float. In this lesson, you will learn how to inspect column datatypes and convert text into usable numbers and datetime objects.",
    visualType: "data_cleaning",
    visualDescription: "Data Type Casting pipeline converting strings to numeric floats and datetimes.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Price": ["$100.5", "$250.0", "$75.25"],\n    "Date": ["2026-01-01", "2026-01-02", "2026-01-03"]\n})\n\n# Clean string and cast\ndf["Price_Clean"] = df["Price"].str.replace("$", "", regex=False).astype(float)\ndf["Date_Clean"] = pd.to_datetime(df["Date"])\nprint(df.dtypes)`,
    tryItYourselfPrompt: "Convert column 'Val' from string ['10', '20'] to integer using .astype(int) in 'df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Val": ["10", "20"]})\ndf["Val"] = df["Val"].astype(int)\nprint(df.dtypes)`,
    tryItYourselfAssertion: "assert df['Val'].dtype == 'int64' or df['Val'].dtype == 'int32', 'Column Val should be converted to integer type!'",
    quickCheckQuestions: [
      {
        question: "Which Pandas function converts string date columns into datetime objects?",
        options: ["pd.parse_date()", "pd.to_datetime()", "pd.as_datetime()", "pd.cast_date()"],
        correctIdx: 1,
        explanation: "`pd.to_datetime()` parses string representations into native pandas timestamp objects."
      }
    ],
    keyTakeaways: [
      "Numeric calculations require `int` or `float` types; string formatting fails math operations.",
      "`pd.to_datetime()` unlocks date extraction features (`.dt.year`, `.dt.day_name()`)."
    ],
    mentorQuestion: "What string characters ($ symbols, commas, trailing spaces) most frequently break numeric type casting?"
  },
  {
    id: "clean_outliers",
    title: "7. Outliers",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Outliers are extreme values that sit far away from the rest of your data points, such as an age recorded as 200 or an erroneous sensor spike. While some outliers represent genuine rare events, others are data entry mistakes that can pull averages off course and distort machine learning models. In this lesson, you will learn how to detect outliers using the Interquartile Range (IQR) and standard box plot boundaries.",
    visualType: "data_cleaning",
    visualDescription: "Box Plot Outlier Detector showing lower bound, IQR range, upper bound, and outlier points.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndata = pd.Series([10, 12, 14, 15, 13, 11, 14, 150]) # 150 is extreme outlier\nQ1 = data.quantile(0.25)\nQ3 = data.quantile(0.75)\nIQR = Q3 - Q1\n\nlower_bound = Q1 - 1.5 * IQR\nupper_bound = Q3 + 1.5 * IQR\noutliers = data[(data < lower_bound) | (data > upper_bound)]\nprint("Outlier Values:\\n", outliers)`,
    tryItYourselfPrompt: "Calculate IQR for pd.Series([10, 20, 30, 40, 50, 60, 70, 80]) into 'iqr_val'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 20, 30, 40, 50, 60, 70, 80])\nq1 = s.quantile(0.25)\nq3 = s.quantile(0.75)\niqr_val = q3 - q1\nprint("IQR:", iqr_val)`,
    tryItYourselfAssertion: "assert iqr_val == 35.0, 'iqr_val should equal 35.0!'",
    quickCheckQuestions: [
      {
        question: "In IQR outlier detection, what multiplier is standard for calculating upper and lower fences?",
        options: ["1.0", "1.5", "2.0", "3.0"],
        correctIdx: 1,
        explanation: "1.5 times IQR above Q3 and below Q1 defines standard mild outlier boundaries."
      }
    ],
    keyTakeaways: [
      "Outliers skew mean statistics and distort machine learning linear boundaries.",
      "Treat outliers by clipping (`np.clip`), transforming (log), or removing valid errors."
    ],
    mentorQuestion: "Why might an outlier point in medical or fraud datasets represent a crucial anomaly rather than a data error?"
  },
  {
    id: "clean_categorical",
    title: "8. Categorical Data",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Categorical text data is often messy due to inconsistent capitalization, accidental extra spaces, or alternate spellings like 'NY' and 'New York'. If these variations are not fixed, your analysis will treat them as completely different categories. In this lesson, you will learn how to trim whitespace, standardize text casing, and map category labels into uniform values.",
    visualType: "data_cleaning",
    visualDescription: "Categorical Standardization pipeline consolidating variations into uniform keys.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"City": [" New York ", "new york", "NY", "New York"]})\n\n# Standardize text\ndf["Clean_City"] = df["City"].str.strip().str.title()\ndf["Clean_City"] = df["Clean_City"].replace({"Ny": "New York"})\nprint(df)`,
    tryItYourselfPrompt: "Strip spaces and uppercase df['State'] = [' ca ', 'ca', 'CA'] into 'clean_state'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"State": [" ca ", "ca", "CA"]})\ndf["Clean_State"] = df["State"].str.strip().str.upper()\nprint(df)`,
    tryItYourselfAssertion: "assert (df['Clean_State'] == 'CA').all(), 'All clean_state values should equal CA!'",
    quickCheckQuestions: [
      {
        question: "Which string method removes both leading and trailing whitespace from text entries?",
        options: [".lower()", ".strip()", ".clean()", ".trim()"],
        correctIdx: 1,
        explanation: "`.strip()` removes trailing and leading spaces."
      }
    ],
    keyTakeaways: [
      "Inconsistent casing or spacing creates false distinct category levels.",
      "Use `.str.strip()`, `.str.title()`, and explicit `.replace()` mapping dictionaries."
    ],
    mentorQuestion: "How do hidden trailing spaces in categorical data impact `df.groupby()` aggregations?"
  },
  {
    id: "clean_encoding",
    title: "9. Encoding",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Machine learning algorithms can only perform calculations on numeric matrices, so text categories must be converted into numbers before training. Ordered categories like Small, Medium, and Large use label encoding, while independent categories like colors use one-hot encoding. In this lesson, you will learn how and when to apply label encoding and one-hot encoding to your categorical features.",
    visualType: "feature_engineering",
    visualDescription: "One-Hot Encoding matrix expansion transformer converting categorical strings to binary columns.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Color": ["Red", "Blue", "Green", "Red"]\n})\n\nencoded = pd.get_dummies(df, columns=["Color"], dtype=int)\nprint(encoded)`,
    tryItYourselfPrompt: "Perform One-Hot Encoding on df with column 'Size': ['S', 'M', 'L'] using pd.get_dummies() into 'dummy_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Size": ["S", "M", "L"]})\ndummy_df = pd.get_dummies(df, dtype=int)\nprint(dummy_df)`,
    tryItYourselfAssertion: "assert 'Size_S' in dummy_df.columns or 'Size_M' in dummy_df.columns, 'Check dummy_df columns!'",
    quickCheckQuestions: [
      {
        question: "When should Label Encoding be used instead of One-Hot Encoding?",
        options: ["When categories have a natural ordinal order (e.g. Small < Medium < Large)", "When categories have no inherent order", "Always"],
        correctIdx: 0,
        explanation: "Label Encoding maps ordered ordinal categories to sequential integers (0, 1, 2)."
      }
    ],
    keyTakeaways: [
      "Label Encoding assigns integer ranks to ordinal data.",
      "One-Hot Encoding (`pd.get_dummies()`) creates binary indicators for nominal data."
    ],
    mentorQuestion: "What is the 'Dummy Variable Trap' in regression models, and how does dropping one indicator column resolve it?"
  },
  {
    id: "clean_scaling",
    title: "10. Scaling",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Feature scaling adjusts numerical columns that have very different scales, such as putting salary in thousands alongside age in tens, onto a standard range. Without scaling, algorithms that measure distances between points will give too much weight to features with larger numbers. In this lesson, you will learn how to apply Min-Max normalization and standard scaling to level the playing field across features.",
    visualType: "feature_engineering",
    visualDescription: "Feature Scaling visualizer stretching raw numerical features to standard [0, 1] bounds.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"Income": [20000, 50000, 120000]})\n\n# Min-Max Scaling: (x - min) / (max - min)\nmin_val = df["Income"].min()\nmax_val = df["Income"].max()\ndf["Income_MinMax"] = (df["Income"] - min_val) / (max_val - min_val)\nprint(df)`,
    tryItYourselfPrompt: "Perform Min-Max scaling on pd.Series([10, 30, 50]) into 'scaled_s'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 30, 50])\nscaled_s = (s - s.min()) / (s.max() - s.min())\nprint(scaled_s)`,
    tryItYourselfAssertion: "assert scaled_s.iloc[0] == 0.0 and scaled_s.iloc[2] == 1.0, 'scaled_s range should be 0.0 to 1.0!'",
    quickCheckQuestions: [
      {
        question: "Which scaling method transforms features to have a mean of 0 and a standard deviation of 1?",
        options: ["Min-Max Scaling", "Z-Score Standardization", "Log Transformation", "Binary Thresholding"],
        correctIdx: 1,
        explanation: "Z-Score Standardization scales features using mean and standard deviation."
      }
    ],
    keyTakeaways: [
      "Distance-based models (KNN, SVM, K-Means) require feature scaling.",
      "Min-Max scales to $[0, 1]$; Standardization scales to $Mean=0, Std=1$."
    ],
    mentorQuestion: "Why do decision tree models remain unaffected by feature scaling, while K-Nearest Neighbors fails without it?"
  },
  {
    id: "clean_validation",
    title: "11. Data Validation",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Data validation involves setting up automated rules to verify that your cleaned data obeys logical real-world constraints. For instance, customer ages must be positive numbers and probabilities must always sit between 0 and 1. In this lesson, you will learn how to write assertion checks and conditional filters to ensure your data stays valid before modeling.",
    visualType: "data_cleaning",
    visualDescription: "Data Constraint Rule Evaluator passing/failing row assertions.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "User_ID": [1, 2, 3],\n    "Age": [25, 30, -5] # Invalid negative age\n})\n\n# Validate constraints\nis_valid_age = (df["Age"] >= 0) & (df["Age"] <= 120)\nprint("Valid Age Mask:\\n", is_valid_age)\nclean_df = df[is_valid_age]\nprint("Validated Data:\\n", clean_df)`,
    tryItYourselfPrompt: "Filter df for rows where Score is between 0 and 100 inclusive into 'valid_scores'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Score": [85, -10, 95, 105]})\nvalid_scores = df[(df["Score"] >= 0) & (df["Score"] <= 100)]\nprint(valid_scores)`,
    tryItYourselfAssertion: "assert len(valid_scores) == 2, 'valid_scores should contain 2 rows!'",
    quickCheckQuestions: [
      {
        question: "What is the purpose of Data Validation in pre-processing pipelines?",
        options: ["To delete all data", "To enforce domain rules and constraints before model ingestion", "To speed up code execution"],
        correctIdx: 1,
        explanation: "Data validation ensures data conforms strictly to expected domain logic and boundary rules."
      }
    ],
    keyTakeaways: [
      "Define explicit domain boundary constraints.",
      "Automate rule validation assertions inside data ingestion pipelines."
    ],
    mentorQuestion: "How do schema validation libraries like Pandera enforce runtime column data contracts?"
  },
  {
    id: "clean_workflow",
    title: "12. Complete Data Cleaning Workflow",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "8 min",
    shortIntro: "A complete data cleaning workflow bundles all your individual preprocessing steps into a repeatable, modular pipeline. Packaging your cleaning code into structured functions ensures that new incoming records receive the exact same treatment as historical data. In this lesson, you will learn how to assemble an end-to-end data cleaning function that takes raw input and returns a pristine dataset.",
    visualType: "data_cleaning",
    visualDescription: "Complete End-to-End Cleaning Pipeline Diagram.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndef clean_dataset(raw_df):\n    df = raw_df.copy()\n    df = df.drop_duplicates()\n    df["Age"] = df["Age"].fillna(df["Age"].median())\n    df["City"] = df["City"].str.strip().str.title()\n    return df\n\nraw_data = pd.DataFrame({\n    "Age": [20, np.nan, 20, 40],\n    "City": [" ny ", "NY", " ny ", " london "]\n})\nprint("Cleaned:\\n", clean_dataset(raw_data))`,
    tryItYourselfPrompt: "Write a cleaning function that drops duplicates and fills missing 'Val' with 0.",
    tryItYourselfStarter: `import pandas as pd\nimport numpy as np\ndef clean_df(df):\n    res = df.copy().drop_duplicates()\n    res["Val"] = res["Val"].fillna(0)\n    return res\n\ndf = pd.DataFrame({"Val": [10, np.nan, 10]})\nprint(clean_df(df))`,
    tryItYourselfAssertion: "assert len(clean_df(pd.DataFrame({'Val': [10, np.nan, 10]}))) == 2, 'Check clean_df function!'",
    quickCheckQuestions: [
      {
        question: "Why should you wrap data cleaning operations into reusable functions or sklearn Pipeline transformers?",
        options: ["To prevent code duplication and ensure identical cleaning steps on test/production data", "Because Python forces you to", "It is only useful for small files"],
        correctIdx: 0,
        explanation: "Reusable cleaning pipelines ensure identical pre-processing logic across training, testing, and production data."
      }
    ],
    keyTakeaways: [
      "Encapsulate cleaning steps into functional pipelines.",
      "Ensure clean functions operate on DataFrame copies (`df.copy()`) to prevent side-effects."
    ],
    mentorQuestion: "How do production data engineering pipelines maintain automated idempotency when cleaning batch datasets?"
  },
  {
    id: "clean_challenge",
    title: "13. Mini Challenge: Clean Customer Dataset",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Cleaning",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Put your cleaning skills into practice with a hands-on customer dataset challenge containing real-world flaws. You will inspect dirty customer records, strip currency symbols, impute missing values, and remove duplicate entries. In this mini challenge, you will build confidence by preparing a messy business dataset for analytics and reporting.",
    visualType: "data_cleaning",
    visualDescription: "Customer Dataset Cleaning Challenge Summary Dashboard.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ncustomer_raw = pd.DataFrame({\n    "CustomerID": [101, 102, 101, 104],\n    "Income_Str": ["$45,000", "$60,000", "$45,000", np.nan],\n    "Country": [" USA ", "usa", " USA ", " UK "]\n})\n\n# Deduplicate, parse numeric string, impute median\ndf = customer_raw.drop_duplicates(subset=["CustomerID"]).copy()\ndf["Income"] = df["Income_Str"].str.replace("$", "", regex=False).str.replace(",", "", regex=False).astype(float)\ndf["Income"] = df["Income"].fillna(df["Income"].median())\ndf["Country"] = df["Country"].str.strip().str.upper()\nprint("Cleaned Customer Records:\\n", df[["CustomerID", "Income", "Country"]])`,
    tryItYourselfPrompt: "Given dirty_df, convert '$100' string to float 100.0 into 'clean_val'.",
    tryItYourselfStarter: `import pandas as pd\ndirty_val = "$100"\nclean_val = float(dirty_val.replace("$", ""))\nprint(clean_val)`,
    tryItYourselfAssertion: "assert clean_val == 100.0, 'clean_val should equal 100.0!'",
    quickCheckQuestions: [
      {
        question: "What is the primary sign that your data pre-processing pipeline was executed successfully?",
        options: ["All missing values, inconsistent formats, and duplicates are resolved without losing data integrity", "The dataset size becomes zero", "All numbers become integers"],
        correctIdx: 0,
        explanation: "Successful data cleaning yields high data quality while preserving underlying true relationships."
      }
    ],
    keyTakeaways: [
      "Mastering data cleaning enables reliable data science and machine learning outcomes.",
      "Always verify dataset shape and null counts before and after running cleaning functions."
    ],
    mentorQuestion: "What automated diagnostic checks would you implement to monitor data quality in daily automated data pipelines?"
  }
];
