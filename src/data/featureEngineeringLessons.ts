import { Lesson } from "../types/lessonTypes";

export const featureEngineeringLessons: Lesson[] = [
  {
    id: "fe_what_is",
    title: "1. What is Feature Engineering?",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Feature engineering is the process of creating new, informative input variables from raw data to help machine learning models learn patterns more effectively. By extracting meaningful signals from messy data, you can significantly boost model accuracy without needing complex algorithms. In this lesson, you will learn what features are and discover why feature engineering is a vital data science skill.",
    visualType: "feature_engineering",
    visualDescription: "Raw Feature -> Mathematical Transformer -> Informative Representation Pipeline Diagram.",
    exampleCode: `import pandas as pd\n\n# Raw feature: Timestamp\ndf = pd.DataFrame({"timestamp": ["2026-05-15 08:30:00", "2026-05-15 18:45:00"]})\ndf["timestamp"] = pd.to_datetime(df["timestamp"])\n\n# Engineered Features:\ndf["hour"] = df["timestamp"].dt.hour\ndf["is_business_hours"] = df["hour"].between(9, 17)\nprint(df[["hour", "is_business_hours"]])`,
    tryItYourselfPrompt: "Extract month from '2026-08-11' into 'month_col' using pd.to_datetime().dt.month.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series(["2026-08-11"])\nmonth_col = pd.to_datetime(s).dt.month\nprint("Month:", month_col.iloc[0])`,
    tryItYourselfAssertion: "assert month_col.iloc[0] == 8, 'Month should be 8!'",
    quickCheckQuestions: [
      {
        question: "Why is Feature Engineering considered one of the highest leverage skills in applied Data Science?",
        options: ["Better feature representations allow simpler algorithms to achieve superior predictive accuracy compared to complex models on raw data", "It saves hard drive space", "It replaces python"],
        correctIdx: 0,
        explanation: "Crafting informative features exposes structural signal directly to algorithms, dramatically lifting performance ceiling."
      }
    ],
    keyTakeaways: [
      "Feature engineering converts raw data into informative predictor variables.",
      "High quality engineered features often beat complex model architectures."
    ],
    mentorQuestion: "Why does the phrase 'Applied Machine Learning is basically Feature Engineering' ring true in industry data science?"
  },
  {
    id: "fe_selection",
    title: "2. Feature Selection Overview",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Feature selection is the technique of identifying and keeping only the most relevant variables while filtering out useless, redundant, or noisy columns. Reducing the number of features prevents models from memorizing background noise, speeds up training, and makes predictions easier to interpret. In this lesson, you will learn how to choose the best features for your model.",
    visualType: "feature_engineering",
    visualDescription: "Feature Selection Gate filtering $P=100$ raw features down to $P=10$ top predictive features.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"id": [1, 2, 3], "feature_a": [10, 20, 30], "constant_col": [5, 5, 5]})\n\n# Drop constant zero-variance features\nclean_df = df.drop(columns=["id", "constant_col"])\nprint("Selected Features:\\n", clean_df)`,
    tryItYourselfPrompt: "Drop column 'useless' from df = pd.DataFrame({'a': [1], 'useless': [0]}).",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"a": [1], "useless": [0]})\nclean_df = df.drop(columns=["useless"])\nprint("Columns:", list(clean_df.columns))`,
    tryItYourselfAssertion: "assert 'useless' not in clean_df.columns, 'Column useless should be dropped!'",
    quickCheckQuestions: [
      {
        question: "What primary hazard occurs when including hundreds of uninformative noisy features in model training?",
        options: ["Overfitting (Curse of Dimensionality) and slower training times", "Code syntax errors", "Database deletion"],
        correctIdx: 0,
        explanation: "Including uninformative noisy features dilutes true signal and triggers the Curse of Dimensionality."
      }
    ],
    keyTakeaways: [
      "Feature selection eliminates noise and mitigates the Curse of Dimensionality.",
      "Improves model training speed, memory footprint, and interpretability."
    ],
    mentorQuestion: "What is the difference between Filter methods, Wrapper methods, and Embedded feature selection methods?"
  },
  {
    id: "fe_removal",
    title: "3. Removing Low Variance & Multicollinear Features",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Removing low-variance and multicollinear features helps eliminate columns that either don't change at all or duplicate information already provided by another feature. Columns with constant values offer zero predictive power, while highly correlated pairs can confuse linear models and distort coefficient weights. In this lesson, you will learn how to detect and remove redundant features safely.",
    visualType: "feature_engineering",
    visualDescription: "Variance Threshold Filter & Correlation Heatmap Matrix pointing out collinear pairs.",
    exampleCode: `import pandas as pd, numpy as np\n\ndf = pd.DataFrame({\n    "sqft": [1000, 1500, 2000],\n    "sqft_meters": [92.9, 139.3, 185.8], # Duplicate correlation = 1.0!\n    "price": [300, 450, 600]\n})\n\n# Drop redundant collinear feature\nclean_df = df.drop(columns=["sqft_meters"])\nprint(clean_df)`,
    tryItYourselfPrompt: "Drop 'collinear_b' when correlation between 'a' and 'collinear_b' is 1.0.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"a": [1, 2], "collinear_b": [2, 4]})\nres = df.drop(columns=["collinear_b"])\nprint("Remaining:", list(res.columns))`,
    tryItYourselfAssertion: "assert 'collinear_b' not in res.columns, 'collinear_b should be dropped!'",
    quickCheckQuestions: [
      {
        question: "Why is multicollinearity problematic for Linear Regression models?",
        options: ["It inflates coefficient variance, making weight interpretations unstable and unreliable", "It causes python to crash", "It reduces row counts"],
        correctIdx: 0,
        explanation: "High feature correlation prevents linear models from isolating the unique marginal contribution of individual features."
      }
    ],
    keyTakeaways: [
      "Remove constant low-variance features (`VarianceThreshold`).",
      "Eliminate multicollinear duplicate features ($r > 0.95$) to stabilize model coefficients."
    ],
    mentorQuestion: "How does calculating Variance Inflation Factor (VIF) identify multicollinearity in multiple regression?"
  },
  {
    id: "fe_numerical_trans",
    title: "4. Numerical Transformations (Log & Power)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Numerical transformations like log and power transforms reshape skewed data into more balanced, bell-shaped distributions. When data has extreme values or long tails—such as house prices or salaries—applying a log transform compresses the scale and helps models learn stable mathematical patterns. In this lesson, you will learn how and when to apply logarithmic transformations to numeric columns.",
    visualType: "feature_engineering",
    visualDescription: "Right-Skewed Distribution Curve converting into Gaussian Normal Bell Curve via Log1p.",
    exampleCode: `import numpy as np\nimport pandas as pd\n\nprices = np.array([50000, 80000, 150000, 500000, 5000000]) # Heavily right-skewed\nlog_prices = np.log1p(prices) # log(1 + x)\n\nprint("Raw Prices:", prices)\nprint("Log Transformed:", np.round(log_prices, 2))`,
    tryItYourselfPrompt: "Apply np.log1p on array [10, 100, 1000] into 'log_arr'.",
    tryItYourselfStarter: `import numpy as np\nlog_arr = np.log1p([10, 100, 1000])\nprint("Log transformed:", np.round(log_arr, 2))`,
    tryItYourselfAssertion: "assert len(log_arr) == 3, 'Transformed array length should be 3!'",
    quickCheckQuestions: [
      {
        question: "Why use `np.log1p(x)` ($\log(1+x)$) instead of standard `np.log(x)`?",
        options: ["To safely handle zero values ($x=0 \implies \log(1+0) = 0$), avoiding undefined $-\infty$ math errors", "It runs faster", "It converts numbers to strings"],
        correctIdx: 0,
        explanation: "`log1p(x)` handles $x=0$ safely without producing mathematical $-\infty$ errors."
      }
    ],
    keyTakeaways: [
      "Log transformation ($\log1p$) compresses right-skewed long-tail numeric distributions.",
      "Helps linear and neural models handle wide feature ranges gracefully."
    ],
    mentorQuestion: "When would you apply a Box-Cox or Yeo-Johnson power transformation instead of a simple log transform?"
  },
  {
    id: "fe_categorical_enc",
    title: "5. Categorical Encoding Overview",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Machine learning algorithms can only process numbers, which means text categories like colors, departments, or cities must be converted into numeric codes. Choosing the right encoding strategy depends on whether your categories have a natural ranking or represent distinct, unordered groups. In this lesson, you will learn the fundamentals of categorical encoding and compare ordinal against nominal approaches.",
    visualType: "feature_engineering",
    visualDescription: "Text Categories Transformer converting Strings into Numeric Encoded Vectors.",
    exampleCode: `import pandas as pd\n\n# Ordinal Categories with natural order\nsize_df = pd.DataFrame({"size": ["Small", "Medium", "Large"]})\nsize_map = {"Small": 1, "Medium": 2, "Large": 3}\nsize_df["size_encoded"] = size_df["size"].map(size_map)\nprint(size_df)`,
    tryItYourselfPrompt: "Map ordinal categories ['Low', 'High'] to [1, 2] using .map().",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"rank": ["Low", "High"]})\ndf["rank_enc"] = df["rank"].map({"Low": 1, "High": 2})\nprint(df)`,
    tryItYourselfAssertion: "assert list(df['rank_enc']) == [1, 2], 'Check ordinal mapping!'",
    quickCheckQuestions: [
      {
        question: "When is Ordinal Encoding appropriate for categorical features?",
        options: ["When categories possess an intrinsic natural mathematical hierarchy or rank (e.g., Small < Medium < Large)", "When categories have no order", "Always"],
        correctIdx: 0,
        explanation: "Ordinal encoding preserves intrinsic sequential ordering ($1, 2, 3$)."
      }
    ],
    keyTakeaways: [
      "Categorical text variables require numeric encoding.",
      "Use Ordinal Encoding for ranked categories; use One-Hot Encoding for unranked nominal categories."
    ],
    mentorQuestion: "Why is applying Ordinal Encoding ($0, 1, 2$) to unranked nominal categories like Country names misleading for linear models?"
  },
  {
    id: "fe_onehot",
    title: "6. One-Hot Encoding",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "One-Hot Encoding converts categorical variables without a natural order into a series of binary columns containing zeros and ones. This representation prevents algorithms from incorrectly assuming that one category is mathematically greater than another. In this lesson, you will learn how to apply One-Hot Encoding in Pandas and avoid the multicollinearity trap by dropping baseline columns.",
    visualType: "feature_engineering",
    visualDescription: "Categorical Column Splitting into Binary Dummy Matrix Columns ($0/1$).",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"color": ["Red", "Blue", "Green"]})\ndummies = pd.get_dummies(df, columns=["color"], drop_first=True)\nprint(dummies)`,
    tryItYourselfPrompt: "Apply pd.get_dummies to DataFrame with column 'gender'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"gender": ["M", "F", "M"]})\ndummies = pd.get_dummies(df, columns=["gender"])\nprint(dummies)`,
    tryItYourselfAssertion: "assert 'gender_M' in dummies.columns or 'gender_F' in dummies.columns, 'Dummy columns created!'",
    quickCheckQuestions: [
      {
        question: "What is the 'Dummy Variable Trap' in One-Hot Encoding, and how do we prevent it?",
        options: ["Perfect multicollinearity resulting from keeping all N dummy columns ($K_1 + K_2 = 1$); prevented by setting `drop_first=True`", "A database bug", "A memory leak"],
        correctIdx: 0,
        explanation: "Keeping all $N$ dummy columns creates perfect multicollinearity; dropping one baseline column (`drop_first=True`) resolves it."
      }
    ],
    keyTakeaways: [
      "One-Hot Encoding expands nominal categories into binary dummy indicator columns.",
      "Set `drop_first=True` to prevent perfect multicollinearity."
    ],
    mentorQuestion: "What is High Cardinality, and why does One-Hot Encoding fail when a categorical feature has 10,000 unique text values?"
  },
  {
    id: "fe_scaling",
    title: "7. Feature Scaling: StandardScaler vs MinMax",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Feature scaling puts numerical variables onto a consistent, uniform scale so that features with large numbers do not dominate smaller ones. Techniques like standardizing with z-scores (StandardScaler) or bounding between 0 and 1 (MinMaxScaler) are critical for distance-based and gradient-based algorithms. In this lesson, you will learn how to choose and apply appropriate scaling methods.",
    visualType: "feature_engineering",
    visualDescription: "StandardScaler ($\mu=0, \sigma=1$) vs MinMaxScaler ($[0, 1]$) Distribution Rescaler.",
    exampleCode: `from sklearn.preprocessing import StandardScaler, MinMaxScaler\nimport numpy as np\n\ndata = np.array([[10], [20], [30], [40], [100]])\n\nstd_scaled = StandardScaler().fit_transform(data)\nminmax_scaled = MinMaxScaler().fit_transform(data)\n\nprint("StandardScaler (mean=0, std=1):\\n", std_scaled.ravel().round(2))\nprint("MinMaxScaler (0 to 1):\\n", minmax_scaled.ravel().round(2))`,
    tryItYourselfPrompt: "Scale array [[10], [20], [30]] using MinMaxScaler().fit_transform().",
    tryItYourselfStarter: `from sklearn.preprocessing import MinMaxScaler\nimport numpy as np\nscaled = MinMaxScaler().fit_transform([[10], [20], [30]])\nprint("Scaled:\\n", scaled.ravel())`,
    tryItYourselfAssertion: "assert scaled[0][0] == 0.0 and scaled[-1][0] == 1.0, 'MinMaxScaler should bound to [0, 1]!'",
    quickCheckQuestions: [
      {
        question: "Which Machine Learning algorithms MANDATE feature scaling prior to training?",
        options: ["Distance/Gradient based algorithms (KNN, SVM, K-Means, Logistic Regression, Neural Networks)", "Decision Trees and Random Forests", "None"],
        correctIdx: 0,
        explanation: "Distance calculations (Euclidean) and gradient descent optimization require uniform feature scales."
      }
    ],
    keyTakeaways: [
      "StandardScaler creates $Z$-scores ($\mu=0, \sigma=1$).",
      "MinMaxScaler bounds features into $[0, 1]$.",
      "Essential for KNN, SVM, K-Means, and Neural Networks."
    ],
    mentorQuestion: "Why are tree-based models (Decision Trees, Random Forests) invariant to feature scaling?"
  },
  {
    id: "fe_binning",
    title: "8. Binning & Discretization",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Binning, or discretization, transforms continuous numbers into discrete categorical groups or buckets, such as converting exact ages into age brackets. This technique helps simplify complex continuous trends and allows models to capture non-linear step patterns in the data. In this lesson, you will learn how to group continuous values into fixed ranges using cut and qcut.",
    visualType: "feature_engineering",
    visualDescription: "Continuous Number Line Bucket Splitter sorting continuous values into discrete interval bins.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"age": [12, 25, 45, 68]})\nbins = [0, 18, 60, 100]\nlabels = ["Child", "Adult", "Senior"]\n\ndf["age_group"] = pd.cut(df["age"], bins=bins, labels=labels)\nprint(df)`,
    tryItYourselfPrompt: "Bin values [10, 50, 90] into bins [0, 30, 70, 100] with labels ['Low', 'Med', 'High'].",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"val": [10, 50, 90]})\ndf["bin"] = pd.cut(df["val"], bins=[0, 30, 70, 100], labels=["Low", "Med", "High"])\nprint(df)`,
    tryItYourselfAssertion: "assert list(df['bin']) == ['Low', 'Med', 'High'], 'Check binning labels!'",
    quickCheckQuestions: [
      {
        question: "What is the difference between `pd.cut()` and `pd.qcut()` in Pandas?",
        options: ["`pd.cut()` bins data by fixed numeric value intervals; `pd.qcut()` bins data into equal-frequency quantile buckets", "They are identical", "qcut is for text"],
        correctIdx: 0,
        explanation: "`pd.cut` uses equal-width value intervals; `pd.qcut` uses equal-frequency quantile sample counts."
      }
    ],
    keyTakeaways: [
      "Binning converts continuous variables into discrete bucket categories.",
      "Use `pd.cut` for fixed value intervals; `pd.qcut` for equal-count quantiles."
    ],
    mentorQuestion: "How can binning help linear models handle non-linear step-function relationships?"
  },
  {
    id: "fe_datetime",
    title: "9. Datetime Feature Extraction",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Raw date and time strings cannot be fed directly into machine learning algorithms, but they contain rich behavioral information. By breaking a timestamp down into individual components like day of the week, month, hour, or weekend indicators, you unlock valuable seasonal signals. In this lesson, you will learn how to extract predictive datetime features in Pandas.",
    visualType: "feature_engineering",
    visualDescription: "Timestamp Decomposition Engine breaking 1 DateTime into 7 numerical indicator columns.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"date": ["2026-08-11 14:00:00", "2026-08-15 09:00:00"]})\ndf["date"] = pd.to_datetime(df["date"])\n\ndf["day_of_week"] = df["date"].dt.dayofweek\ndf["is_weekend"] = df["day_of_week"].isin([5, 6]).astype(int)\nprint(df[["day_of_week", "is_weekend"]])`,
    tryItYourselfPrompt: "Extract day of week (dt.dayofweek) from '2026-08-11' into 'dow'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series(["2026-08-11"])\ndow = pd.to_datetime(s).dt.dayofweek\nprint("Day of week:", dow.iloc[0])`,
    tryItYourselfAssertion: "assert dow.iloc[0] == 1, 'Aug 11 2026 is Tuesday (dayofweek = 1)!'",
    quickCheckQuestions: [
      {
        question: "Why is extracting cyclical sine/cosine features ($\sin(\frac{2\pi \cdot \text{hour}}{24}), \cos(\frac{2\pi \cdot \text{hour}}{24})$) recommended for hours of the day?",
        options: ["Because hour 23 and hour 0 are 1 hour apart in reality; cyclical encoding captures continuous temporal looping without artificial numerical jumps", "To save memory", "To convert hours to text"],
        correctIdx: 0,
        explanation: "Cyclical transformations preserve continuous distance wrap-around ($23:00 \to 00:00$)."
      }
    ],
    keyTakeaways: [
      "Decompose timestamps into informative temporal components.",
      "Use cyclical sine/cosine encoding for looping time intervals (hours, months)."
    ],
    mentorQuestion: "How do lag features and rolling window averages capture temporal dependencies in time-series forecasting?"
  },
  {
    id: "fe_domain",
    title: "10. Domain-Specific Interaction Features",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Advanced",
    duration: "7 min",
    shortIntro: "Domain-specific interaction features are custom variables created by combining two or more existing columns using mathematical operations like ratios, products, or differences. Incorporating real-world business context—such as calculating a debt-to-income ratio or price per square foot—often reveals stronger relationships than raw values alone. In this lesson, you will learn how to engineer domain features.",
    visualType: "feature_engineering",
    visualDescription: "Feature Combination Engine deriving Domain Ratios ($X_1 / X_2$).",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"income": [50000, 100000], "debt": [10000, 40000]})\n# Domain Feature: Debt-to-Income Ratio\ndf["dti_ratio"] = df["debt"] / df["income"]\nprint(df)`,
    tryItYourselfPrompt: "Create domain ratio feature 'price_per_sqft' = price / sqft in DataFrame.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"price": [300000], "sqft": [1500]})\ndf["price_per_sqft"] = df["price"] / df["sqft"]\nprint("Price/sqft:", df["price_per_sqft"].iloc[0])`,
    tryItYourselfAssertion: "assert df['price_per_sqft'].iloc[0] == 200.0, 'Price per sqft should equal 200.0!'",
    quickCheckQuestions: [
      {
        question: "What is a domain-specific interaction feature?",
        options: ["A new feature engineered by combining two or more raw features using subject matter expertise (e.g. Ratio = Debt / Income)", "A random number", "A target label"],
        correctIdx: 0,
        explanation: "Domain interaction features encapsulate business domain relationships mathematically."
      }
    ],
    keyTakeaways: [
      "Combine raw features into informative business ratios.",
      "Domain expertise guides powerful interaction feature construction."
    ],
    mentorQuestion: "Why do polynomial feature interactions ($X_1 \cdot X_2$) help linear models learn complex feature relationships?"
  },
  {
    id: "fe_leakage",
    title: "11. Preventing Feature Engineering Leakage",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Feature engineering leakage happens when information from your test dataset inadvertently influences how you calculate transformations during training. When this occurs, test results look unrealistically optimistic, but the model fails when exposed to real production data. In this lesson, you will learn how to isolate your transformations cleanly using scikit-learn pipelines.",
    visualType: "feature_engineering",
    visualDescription: "Pipeline Encapsulation Barrier enforcing Strict Isolation between Train and Test sets.",
    exampleCode: `from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\n# Encapsulated Pipeline prevents Data Leakage during CV\npipeline = Pipeline([\n    ("scaler", StandardScaler()),\n    ("classifier", LogisticRegression())\n])\nprint("Pipeline constructed to prevent Feature Engineering Data Leakage!")`,
    tryItYourselfPrompt: "Construct a scikit-learn Pipeline with StandardScaler and LogisticRegression.",
    tryItYourselfStarter: `from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\npipe = Pipeline([("scaler", StandardScaler()), ("clf", LogisticRegression())])\nprint("Steps:", list(pipe.named_steps.keys()))`,
    tryItYourselfAssertion: "assert 'scaler' in pipe.named_steps and 'clf' in pipe.named_steps, 'Pipeline steps verified!'",
    quickCheckQuestions: [
      {
        question: "Why should you fit feature scaling transformers on Training data ONLY?",
        options: ["To prevent test set statistical information (mean/std) from leaking into the training pipeline", "Because test data is empty", "To speed up python"],
        correctIdx: 0,
        explanation: "Fitting transformers on test data exposes future distribution statistics, causing Data Leakage."
      }
    ],
    keyTakeaways: [
      "Never compute preprocessing statistics across full combined datasets.",
      "Encapsulate preprocessing steps inside scikit-learn `Pipeline` objects."
    ],
    mentorQuestion: "What happens when Target Encoding is computed over full datasets without out-of-fold cross-validation?"
  },
  {
    id: "fe_challenge",
    title: "12. End-to-End Feature Pipeline Challenge",
    group: "Data Science",
    category: "Data Science",
    topicName: "Feature Engineering",
    level: "Advanced",
    duration: "10 min",
    shortIntro: "In this hands-on feature pipeline challenge, you will bring together everything you have learned to build an end-to-end data preparation workflow. You will use scikit-learn's ColumnTransformer to simultaneously scale numeric columns, encode categorical values, and handle missing data in one smooth pipeline. In this lesson, you will test your skills by constructing a complete preprocessing solution.",
    visualType: "feature_engineering",
    visualDescription: "ColumnTransformer Pipeline Architecture handling Mixed Numeric & Categorical Pipelines.",
    exampleCode: `import pandas as pd\nimport numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import Pipeline\n\n# Raw Mixed Dataset\ndf = pd.DataFrame({\n    "age": [25, np.nan, 45],\n    "city": ["NY", "LA", "NY"],\n    "target": [0, 1, 0]\n})\n\nnum_transformer = Pipeline([("imputer", SimpleImputer(strategy="median")), ("scaler", StandardScaler())])\ncat_transformer = OneHotEncoder(drop="first")\n\npreprocessor = ColumnTransformer([\n    ("num", num_transformer, ["age"]),\n    ("cat", cat_transformer, ["city"])\n])\n\nX_processed = preprocessor.fit_transform(df[["age", "city"]])\nprint("Processed Matrix Shape:", X_processed.shape)`,
    tryItYourselfPrompt: "Build a ColumnTransformer processing numeric 'age' and categorical 'city'.",
    tryItYourselfStarter: `import pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\ndf = pd.DataFrame({"age": [20, 30], "city": ["A", "B"]})\nct = ColumnTransformer([("num", StandardScaler(), ["age"]), ("cat", OneHotEncoder(), ["city"])])\nres = ct.fit_transform(df)\nprint("Transformed shape:", res.shape)`,
    tryItYourselfAssertion: "assert res.shape == (2, 3), 'Transformed shape should be (2, 3)!'",
    quickCheckQuestions: [
      {
        question: "What scikit-learn class applies distinct preprocessing pipelines to different dataframe column subsets simultaneously?",
        options: ["ColumnTransformer", "FeatureUnion", "DataScaler", "RowPipeline"],
        correctIdx: 0,
        explanation: "`ColumnTransformer` routes numeric columns to scaling/imputation and categorical columns to encoding seamlessly."
      }
    ],
    keyTakeaways: [
      "Mastering ColumnTransformer enables production-grade preprocessing pipelines.",
      "Cleanly handles mixed data types without manual row/column loops."
    ],
    mentorQuestion: "How do production ML pipelines benefit from saving fitted ColumnTransformer objects using joblib/pickle?"
  }
];
