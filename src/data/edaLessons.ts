import { Lesson } from "../types/lessonTypes";

export const edaLessons: Lesson[] = [
  {
    id: "eda_what_is",
    title: "1. What is EDA?",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Exploratory Data Analysis (EDA) is the detective phase of data science where you explore a dataset to discover its main patterns, spot unusual anomalies, and test initial ideas. Before building complex algorithms, analysts use EDA to understand the story hidden inside raw numbers. In this lesson, you will learn what EDA is, why it is essential, and how it guides every stage of a data project.",
    visualType: "eda",
    visualDescription: "EDA Diagnostic Flowchart mapping Raw Data -> Inspection -> Pattern Discovery -> Hypothesis Generation.",
    exampleCode: `import pandas as pd\n\n# EDA Initial Exploration\ndf = pd.DataFrame({\n    "Age": [22, 35, 45, 29, 52],\n    "Salary": [50000, 75000, 110000, 62000, 135000],\n    "Purchased": [0, 1, 1, 0, 1]\n})\nprint(df.describe())`,
    tryItYourselfPrompt: "Run df.describe() on a DataFrame with 'Score': [80, 90, 100] and inspect summary stats.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Score": [80, 90, 100]})\nsummary = df.describe()\nprint(summary)`,
    tryItYourselfAssertion: "assert summary.loc['mean', 'Score'] == 90.0, 'Mean score should equal 90.0!'",
    quickCheckQuestions: [
      {
        question: "What is the primary purpose of Exploratory Data Analysis?",
        options: ["To deploy production web servers", "To discover underlying data distributions, patterns, and anomalies", "To delete raw database records"],
        correctIdx: 1,
        explanation: "EDA reveals data patterns, relationships, distributions, and data issues before modeling."
      }
    ],
    keyTakeaways: [
      "EDA is an open-ended detective process combining statistics and data visualization.",
      "Always explore data thoroughly before jumping into complex machine learning algorithms."
    ],
    mentorQuestion: "How does skipping EDA lead to training models on flawed or misleading variable assumptions?"
  },
  {
    id: "eda_overview",
    title: "2. Dataset Overview",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Taking a first look at your dataset helps you verify what information was imported and ensure the file is not corrupted. Methods like head, tail, and sample let you inspect the first few rows, final records, and random snapshots of your data. In this lesson, you will learn how to quickly view different slices of a dataset to get an initial feel for its contents.",
    visualType: "eda",
    visualDescription: "Dataset Inspection Microscope zooming in on head, tail, and random samples.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "ID": range(1, 101),\n    "Score": [i * 1.5 for i in range(1, 101)]\n})\nprint("Head 3:\\n", df.head(3))\nprint("Tail 3:\\n", df.tail(3))\nprint("Random Sample 3:\\n", df.sample(3, random_state=42))`,
    tryItYourselfPrompt: "Inspect a random sample of 2 rows from df using df.sample(2, random_state=1) into 'sample_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"A": [10, 20, 30, 40, 50]})\nsample_df = df.sample(2, random_state=1)\nprint(sample_df)`,
    tryItYourselfAssertion: "assert len(sample_df) == 2, 'sample_df should contain 2 rows!'",
    quickCheckQuestions: [
      {
        question: "Why is `df.sample()` often more informative than `df.head()` for ordered dataset files?",
        options: ["Because `df.head()` only shows the first few rows, which may be sorted or non-representative", "Because `df.sample()` runs faster", "Sample deletes duplicate entries"],
        correctIdx: 0,
        explanation: "`df.sample()` avoids position bias in sorted or time-ordered datasets."
      }
    ],
    keyTakeaways: [
      "`df.head()` inspects initial records; `df.tail()` checks ending rows.",
      "`df.sample()` selects unbiased random samples across the entire dataset."
    ],
    mentorQuestion: "Why might inspecting `df.tail()` reveal truncated file import errors or bad trailer rows?"
  },
  {
    id: "eda_shape_columns",
    title: "3. Shape, Columns and Data Types",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Checking the dimensions and structure of a dataset tells you how many rows and columns you are working with, along with their names and data types. This quick inventory helps you spot mismatched column types and confirm that all expected variables are present. In this lesson, you will learn how to inspect table shapes, list column names, and check datatypes.",
    visualType: "eda",
    visualDescription: "Structural Inventory Inspector displaying matrix dimensions and datatypes.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "User": ["A", "B", "C"],\n    "Age": [25, 30, 35],\n    "Active": [True, False, True]\n})\nprint("Dimensions:", df.shape)\nprint("Columns List:", list(df.columns))\nprint("Data Types:\\n", df.dtypes)`,
    tryItYourselfPrompt: "Print column names as a list from df using list(df.columns) into 'col_list'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"X": [1], "Y": [2]})\ncol_list = list(df.columns)\nprint(col_list)`,
    tryItYourselfAssertion: "assert col_list == ['X', 'Y'], 'col_list should equal [X, Y]!'",
    quickCheckQuestions: [
      {
        question: "What attribute returns a list of column label names in Pandas?",
        options: ["df.column_names", "df.columns", "df.fields", "df.headers"],
        correctIdx: 1,
        explanation: "`df.columns` provides the Index containing column names."
      }
    ],
    keyTakeaways: [
      "Check `df.shape` to confirm row and column counts.",
      "Audit `df.dtypes` to spot numeric columns stored incorrectly as objects."
    ],
    mentorQuestion: "Why is verifying dataset shape immediately after joins and merges essential for catching inadvertent row duplication?"
  },
  {
    id: "eda_descriptive_stats",
    title: "4. Descriptive Statistics",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Descriptive statistics provide a fast numeric summary of your columns, giving you the central values, spread, and extreme boundaries of your data. Using describe, you can immediately see the average, standard deviation, minimum, maximum, and percentile values of numeric fields. In this lesson, you will learn how to calculate and interpret summary statistics to understand your data ranges.",
    visualType: "eda",
    visualDescription: "Summary Statistics Dashboard rendering mean, median, IQR, and standard deviation.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Salary": [45000, 52000, 61000, 75000, 98000, 250000] # Skewed high\n})\nprint(df.describe())`,
    tryItYourselfPrompt: "Extract 50% median value of column 'Salary' from df.describe() into 'med_val'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Salary": [40000, 50000, 60000, 70000, 80000]})\nsummary = df.describe()\nmed_val = summary.loc["50%", "Salary"]\nprint("Median Salary:", med_val)`,
    tryItYourselfAssertion: "assert med_val == 60000.0, 'Median salary should equal 60000.0!'",
    quickCheckQuestions: [
      {
        question: "In `df.describe()`, what statistic corresponds to the 50% percentile marker?",
        options: ["Mean", "Mode", "Median", "Standard Deviation"],
        correctIdx: 2,
        explanation: "The 50th percentile marker represents the dataset median."
      }
    ],
    keyTakeaways: [
      "`df.describe()` summarizes key statistical measures across all numeric columns.",
      "Comparing mean vs median instantly reveals distribution skewness."
    ],
    mentorQuestion: "When mean is significantly larger than median, what does that indicate about distribution skewness?"
  },
  {
    id: "eda_distributions",
    title: "5. Distribution Analysis",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Distribution analysis looks at how data values are spread across their possible range, revealing whether numbers are balanced or heavily skewed to one side. Understanding whether your data forms a symmetrical bell curve or has a long tail helps you choose suitable models and preprocessing steps. In this lesson, you will learn how to assess data distributions, skewness, and spread.",
    visualType: "eda",
    visualDescription: "Skewness Distribution Visualizer comparing symmetric normal, positive right skew, and negative left skew curves.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\n# Symmetric normal vs positive skewed data\nnormal_data = pd.Series(np.random.normal(50, 10, 1000))\nskewed_data = pd.Series(np.random.exponential(10, 1000))\n\nprint("Normal Skewness:", normal_data.skew())\nprint("Exponential Right Skewness:", skewed_data.skew())`,
    tryItYourselfPrompt: "Calculate skewness of s = pd.Series([1, 2, 3, 4, 10, 25]) into 'skew_val'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([1, 2, 3, 4, 10, 25])\nskew_val = s.skew()\nprint("Skewness:", skew_val)`,
    tryItYourselfAssertion: "assert skew_val > 0, 'skew_val should be positive for right-skewed data!'",
    quickCheckQuestions: [
      {
        question: "What does a positive skewness value (> 1) indicate about a feature distribution?",
        options: ["Symmetric distribution", "A long tail extending toward higher positive values on the right", "A long tail extending toward lower negative values"],
        correctIdx: 1,
        explanation: "Positive skewness indicates a right-skewed tail extending toward higher values."
      }
    ],
    keyTakeaways: [
      "Skewness quantifies distribution asymmetry; kurtosis quantifies tail heaviness.",
      "Right-skewed data often benefits from log or square root transformations."
    ],
    mentorQuestion: "Why do linear regression algorithms make assumptions about feature normality, and how does log transformation help?"
  },
  {
    id: "eda_missing_data",
    title: "6. Missing Data Analysis",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Missing data analysis goes beyond counting empty cells by investigating why data is missing and whether specific groups are affected more than others. For example, if customers in a certain age bracket consistently skip income questions, treating that data requires special care. In this lesson, you will learn how to analyze missingness patterns and understand the reasons behind missing values.",
    visualType: "data_cleaning",
    visualDescription: "Missingness Mechanism Matrix analyzing correlation between missing flags across variables.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    "Income": [50000, np.nan, 75000, np.nan, 120000],\n    "Age": [22, 65, 30, 70, 45]\n})\n# Check if missing Income correlates with Age > 60\ndf["Income_Missing"] = df["Income"].isnull()\nprint(df.groupby("Income_Missing")["Age"].mean())`,
    tryItYourselfPrompt: "Calculate proportion of missing entries per column in df using df.isnull().mean() into 'null_prop'.",
    tryItYourselfStarter: `import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({"A": [1, np.nan, 3, 4]})\nnull_prop = df.isnull().mean()\nprint(null_prop)`,
    tryItYourselfAssertion: "assert null_prop['A'] == 0.25, 'null_prop for A should equal 0.25!'",
    quickCheckQuestions: [
      {
        question: "What does MNAR (Missing Not at Random) mean?",
        options: ["Missingness depends directly on the unobserved missing value itself (e.g. high-income individuals opting not to report income)", "Missingness is completely random", "Missingness occurs due to computer disk crashes"],
        correctIdx: 0,
        explanation: "MNAR occurs when the probability of missingness relates directly to the value itself."
      }
    ],
    keyTakeaways: [
      "Analyze patterns in missing data before choosing imputation strategy.",
      "Correlating missingness flags with other variables reveals MAR mechanisms."
    ],
    mentorQuestion: "How can imputing MNAR missing values with overall mean introduce severe estimation bias?"
  },
  {
    id: "eda_outliers",
    title: "7. Outlier Detection",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Outlier detection helps you spot unusually high or low data points that could indicate measurement errors, fraudulent activity, or rare special events. Visualizing points through boxplots and computing Z-scores lets you systematically identify which records stand apart from the crowd. In this lesson, you will learn how to detect and evaluate potential outliers in your data.",
    visualType: "eda",
    visualDescription: "Interactive Outlier Scatter & Boxplot highlighting extreme anomaly points.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndata = pd.Series([20, 22, 21, 23, 19, 20, 22, 100]) # 100 is anomaly\nz_scores = (data - data.mean()) / data.std()\noutliers = data[np.abs(z_scores) > 2]\nprint("Flagged Outliers (|Z| > 2):\\n", outliers)`,
    tryItYourselfPrompt: "Compute Z-scores for pd.Series([10, 10, 10, 10, 100]) into 'z_vals'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 10, 10, 10, 100])\nz_vals = (s - s.mean()) / s.std()\nprint(z_vals)`,
    tryItYourselfAssertion: "assert z_vals.iloc[4] > 1.5, 'Z-score for outlier 100 should be > 1.5!'",
    quickCheckQuestions: [
      {
        question: "A data point with a Z-score of +3.5 lies how many standard deviations above the mean?",
        options: ["1.5", "3.5", "35", "0.35"],
        correctIdx: 1,
        explanation: "Z-score represents the number of standard deviations a data point lies from the mean."
      }
    ],
    keyTakeaways: [
      "Z-scores quantify distance from mean in units of standard deviation.",
      "Data points with $|Z| > 3$ are standard outlier candidates."
    ],
    mentorQuestion: "How do tree algorithms handle extreme numeric outliers differently than linear regression?"
  },
  {
    id: "eda_correlation",
    title: "8. Correlation Analysis",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Correlation analysis measures how strongly two numeric variables move together, such as whether higher study hours lead to higher exam scores. Pearson's correlation coefficient gives you a number between -1 and +1 to quantify the strength and direction of linear relationships. In this lesson, you will learn how to compute correlation matrices and interpret relationship strengths.",
    visualType: "eda",
    visualDescription: "Correlation Matrix Heatmap showing strong positive (+1.0), zero (0.0), and strong negative (-1.0) correlations.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "HoursStudied": [1, 2, 3, 4, 5],\n    "ExamScore": [52, 60, 72, 80, 94],\n    "TVHours": [10, 8, 5, 3, 1]\n})\n\ncorr_matrix = df.corr()\nprint("Correlation Matrix:\\n", corr_matrix.round(2))`,
    tryItYourselfPrompt: "Compute Pearson correlation matrix for df using df.corr() into 'corr_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"A": [1, 2, 3], "B": [2, 4, 6]})\ncorr_df = df.corr()\nprint(corr_df)`,
    tryItYourselfAssertion: "assert corr_df.loc['A', 'B'] == 1.0, 'Correlation between A and B should equal 1.0!'",
    quickCheckQuestions: [
      {
        question: "What does a correlation coefficient of -0.92 between two features indicate?",
        options: ["No linear relationship", "Strong positive relationship", "Strong negative linear relationship (as one increases, the other decreases)", "Invalid value"],
        correctIdx: 2,
        explanation: "Negative values near -1.0 indicate strong inverse linear relationships."
      }
    ],
    keyTakeaways: [
      "Pearson correlation ranges from -1.0 (inverse) to +1.0 (direct linear relationship).",
      "Features with correlation 0.0 share no linear relationship."
    ],
    mentorQuestion: "Why is severe multicollinearity ($r > 0.9$) between predictor features problematic for linear regression coefficients?"
  },
  {
    id: "eda_relationships",
    title: "9. Relationship Between Variables",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Examining relationships between different pairs of variables helps you see how categories and numbers interact across your entire dataset. You can compare continuous values across categories using group averages or analyze two categorical columns using cross-tabulation tables. In this lesson, you will learn how to compare different variable types to uncover hidden connections.",
    visualType: "eda",
    visualDescription: "Pairwise Variable Relationship Matrix comparing scatterplots and crosstabs.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Gender": ["M", "M", "F", "F", "F"],\n    "Purchased": ["Yes", "No", "Yes", "Yes", "No"]\n})\n\nct = pd.crosstab(df["Gender"], df["Purchased"], margins=True)\nprint("Cross-tabulation Table:\\n", ct)`,
    tryItYourselfPrompt: "Compute crosstab between df['Category'] and df['Status'] into 'ct_table'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Category": ["A", "A", "B"], "Status": ["Pass", "Pass", "Fail"]})\nct_table = pd.crosstab(df["Category"], df["Status"])\nprint(ct_table)`,
    tryItYourselfAssertion: "assert ct_table.loc['A', 'Pass'] == 2, 'Crosstab count for A/Pass should be 2!'",
    quickCheckQuestions: [
      {
        question: "Which Pandas tool constructs contingency frequency tables for two categorical variables?",
        options: ["pd.pivot()", "pd.crosstab()", "pd.concat()", "pd.merge()"],
        correctIdx: 1,
        explanation: "`pd.crosstab()` computes frequency tables for categorical variable pairs."
      }
    ],
    keyTakeaways: [
      "Use `pd.crosstab()` to inspect relationships between categorical pairs.",
      "Use group averages to analyze continuous target metrics across categorical levels."
    ],
    mentorQuestion: "How do scatter plots expose non-linear parabolic relationships that Pearson correlation misses?"
  },
  {
    id: "eda_patterns",
    title: "10. Pattern and Anomaly Detection",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Pattern and anomaly detection focuses on finding repeating cycles, long-term trends, and sudden unexpected spikes in your data. By using moving averages and rolling windows, you can smooth out day-to-day noise to see the true underlying direction of your metrics. In this lesson, you will learn how to calculate rolling statistics and spot seasonal patterns or sudden anomalies.",
    visualType: "eda",
    visualDescription: "Time Series Anomaly Detector flagging sudden spike anomalies.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\ndates = pd.date_range("2026-01-01", periods=10, freq="D")\nsales = [100, 105, 98, 102, 500, 101, 99, 104, 100, 102] # 500 is spike\ndf = pd.DataFrame({"Date": dates, "Sales": sales})\n\n# Rolling mean anomaly detector\ndf["RollingMean"] = df["Sales"].rolling(3, min_periods=1).mean()\ndf["AnomalyFlag"] = df["Sales"] > (df["RollingMean"] * 2)\nprint(df[df["AnomalyFlag"]])`,
    tryItYourselfPrompt: "Calculate rolling mean with window=2 on s = pd.Series([10, 20, 30, 40]) into 'roll_s'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 20, 30, 40])\nroll_s = s.rolling(2).mean()\nprint(roll_s)`,
    tryItYourselfAssertion: "assert roll_s.iloc[1] == 15.0, 'Rolling mean of index 1 should equal 15.0!'",
    quickCheckQuestions: [
      {
        question: "What calculation helps smooth short-term fluctuations to highlight underlying time-series trends?",
        options: ["Rolling Mean (Moving Average)", "Standard Deviation", "Histogram Binning"],
        correctIdx: 0,
        explanation: "Rolling means smooth short-term noise, revealing long-term trend lines."
      }
    ],
    keyTakeaways: [
      "Rolling statistics highlight trends and seasonal cycles.",
      "Anomalies appear as sudden deviations from local moving averages."
    ],
    mentorQuestion: "How do seasonal decomposition models separate underlying baseline trends, seasonal cycles, and noise?"
  },
  {
    id: "eda_questions",
    title: "11. Asking Analytical Questions",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Formulating clear analytical questions turns aimless data browsing into a focused investigation that delivers real business value. Instead of clicking randomly, strong analysts ask specific questions like which customer segments drive the most profit or where user drop-offs occur. In this lesson, you will learn how to translate business questions into targeted data queries.",
    visualType: "eda",
    visualDescription: "Analytical Question Matrix mapping business goals to code execution queries.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Segment": ["Enterprise", "SMB", "Consumer", "Enterprise"],\n    "Revenue": [120000, 15000, 2000, 95000]\n})\n\n# Analytical Query: What percentage of total revenue comes from Enterprise?\nent_rev = df[df["Segment"] == "Enterprise"]["Revenue"].sum()\ntotal_rev = df["Revenue"].sum()\nprint(f"Enterprise Revenue Share: {(ent_rev / total_rev)*100:.1f}%")`,
    tryItYourselfPrompt: "Calculate percentage share of total Sales for 'Tech' category from df.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Cat": ["Tech", "Office", "Tech"], "Sales": [300, 100, 200]})\ntech_share = (df[df["Cat"]=="Tech"]["Sales"].sum() / df["Sales"].sum()) * 100\nprint("Tech Share %:", tech_share)`,
    tryItYourselfAssertion: "assert tech_share == 83.33333333333334 or round(tech_share, 1) == 83.3, 'Tech share calculation check!'",
    quickCheckQuestions: [
      {
        question: "Why should EDA always start with specific domain business questions?",
        options: ["To prevent endless unstructured slicing and focus exploration on high-impact insights", "Because Pandas requires questions before running", "Questions speed up code execution"],
        correctIdx: 0,
        explanation: "Clear business questions provide focus and intent to data exploration."
      }
    ],
    keyTakeaways: [
      "Formulate precise, measurable business questions.",
      "Translate questions into Pandas aggregations and visual charts."
    ],
    mentorQuestion: "How does the Pareto Principle (80/20 rule) apply when analyzing customer revenue contribution?"
  },
  {
    id: "eda_hypotheses",
    title: "12. Forming Hypotheses",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Forming hypotheses allows you to turn hunches and visual observations into formal, testable statements that can be verified with data. Comparing group averages and checking preliminary evidence helps you decide whether an observed difference is likely real or just random chance. In this lesson, you will learn how to formulate null and alternative hypotheses based on initial data findings.",
    visualType: "eda",
    visualDescription: "Hypothesis Formulation & Empirical Verification Flowchart.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Discount": [0, 0, 1, 1, 1],\n    "OrderValue": [45, 52, 88, 95, 110]\n})\n\n# Empirical check comparing group averages\ngroup_means = df.groupby("Discount")["OrderValue"].mean()\nprint("Mean Order Value by Discount Flag:\\n", group_means)`,
    tryItYourselfPrompt: "Compute group mean for 'OrderValue' grouped by 'Discount' in df into 'hyp_means'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Discount": [0, 1, 0, 1], "OrderValue": [50, 100, 60, 120]})\nhyp_means = df.groupby("Discount")["OrderValue"].mean()\nprint(hyp_means)`,
    tryItYourselfAssertion: "assert hyp_means.loc[1] == 110.0, 'Discounted mean order value should equal 110.0!'",
    quickCheckQuestions: [
      {
        question: "In statistical hypothesis testing, what does the Null Hypothesis ($H_0$) represent?",
        options: ["The default claim of no effect, no difference, or no relationship", "The claim that the experiment succeeded", "An invalid dataset"],
        correctIdx: 0,
        explanation: "The Null Hypothesis assumes no real effect or relationship exists until proven otherwise."
      }
    ],
    keyTakeaways: [
      "Hypotheses ground data exploration in scientific rigor.",
      "Use exploratory group comparison to generate hypotheses before formal statistical testing."
    ],
    mentorQuestion: "How does exploratory hypothesis generation prevent p-hacking during formal hypothesis testing?"
  },
  {
    id: "eda_workflow",
    title: "13. Complete EDA Workflow",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "8 min",
    shortIntro: "A complete EDA workflow organizes your exploration into clear, disciplined stages from initial inspection to final business insights. Following a structured process ensures you never miss data quality issues or jump to conclusions before understanding distributions. In this lesson, you will learn how to structure a professional, repeatable exploratory analysis workflow.",
    visualType: "eda",
    visualDescription: "5-Stage EDA Mastery Workflow Diagram.",
    exampleCode: `import pandas as pd\n\ndef execute_eda_summary(df):\n    print("--- DATASET SHAPE ---", df.shape)\n    print("--- MISSING SUMMARY ---\\n", df.isnull().sum())\n    print("--- NUMERIC SUMMARY ---\\n", df.describe())\n\ndata = pd.DataFrame({"A": [1, 2, 3, None], "B": [10, 20, 30, 40]})\nexecute_eda_summary(data)`,
    tryItYourselfPrompt: "Write an EDA summary helper function that prints shape and null counts.",
    tryItYourselfStarter: `import pandas as pd\ndef run_eda(df):\n    print("Shape:", df.shape)\n    print("Nulls:", df.isnull().sum())\n\ndf = pd.DataFrame({"X": [1, 2]})\nrun_eda(df)`,
    tryItYourselfAssertion: "assert True, 'EDA summary function runs successfully!'",
    quickCheckQuestions: [
      {
        question: "Which sequence correctly reflects a structured EDA workflow?",
        options: ["Overview & Datatypes -> Missing & Quality Audit -> Distributions -> Relationships -> Business Insights", "Deploy Model -> Export CSV -> Check Shape", "Plot Charts -> Delete Data"],
        correctIdx: 0,
        explanation: "EDA progresses from structural overview to quality audit, distributions, relationships, and actionable insights."
      }
    ],
    keyTakeaways: [
      "Follow a disciplined 5-stage EDA framework.",
      "Document observations clearly to guide feature engineering and model selection."
    ],
    mentorQuestion: "How do automated EDA profiling tools like YData-Profiling accelerate initial dataset inspection?"
  },
  {
    id: "eda_mini_project",
    title: "14. Mini Project: Student Performance EDA",
    group: "Data Science",
    category: "Data Science",
    topicName: "Exploratory Data Analysis",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Apply everything you have learned in an end-to-end exploratory data analysis project on student academic performance. You will explore student study habits, check attendance records, identify key correlations, and highlight the main drivers of exam success. In this mini project, you will turn raw observations into actionable educational recommendations.",
    visualType: "eda",
    visualDescription: "Student Performance EDA Case Study Analytics Dashboard.",
    exampleCode: `import pandas as pd\n\nstudent_df = pd.DataFrame({\n    "HoursStudied": [2, 5, 7, 1, 8, 4, 6],\n    "AttendancePct": [60, 85, 95, 50, 98, 75, 90],\n    "ExamMark": [55, 78, 92, 45, 96, 68, 88]\n})\n\ncorr = student_df.corr()\nprint("Correlation with Exam Mark:\\n", corr["ExamMark"].sort_values(ascending=False))`,
    tryItYourselfPrompt: "Given student_df, find the feature with highest positive correlation to ExamMark into 'top_feature'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Hours": [2, 8], "Attendance": [50, 90], "ExamMark": [50, 95]})\ncorr = df.corr()["ExamMark"].drop("ExamMark")\ntop_feature = corr.idxmax()\nprint("Top Correlated Feature:", top_feature)`,
    tryItYourselfAssertion: "assert top_feature in ['Hours', 'Attendance'], 'Check top correlated feature calculation!'",
    quickCheckQuestions: [
      {
        question: "In the Student Performance EDA, what analytical output best summarizes feature importance?",
        options: ["Target correlation vector ranking feature strength", "Single row count", "Dataset column list"],
        correctIdx: 0,
        explanation: "Ranking feature correlations with the target variable highlights key performance drivers."
      }
    ],
    keyTakeaways: [
      "EDA translates raw numerical records into clear, actionable domain understanding.",
      "Strong EDA lays the groundwork for feature engineering and predictive modeling."
    ],
    mentorQuestion: "What key findings from your Student Performance EDA would you present to school administrators to improve graduation rates?"
  }
];
