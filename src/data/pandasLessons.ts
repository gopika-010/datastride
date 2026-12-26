import { Lesson } from "../types/lessonTypes";

export const pandasLessons: Lesson[] = [
  {
    id: "pandas_intro",
    title: "1. Introduction to Pandas",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Pandas is the most popular Python library for working with structured, tabular data like spreadsheets and database tables. While raw Python and NumPy work well with pure numbers, Pandas gives you labeled rows and columns that make handling real-world datasets intuitive. In this lesson, you will learn what Pandas is, why it is essential for data analysts, and how to verify your installation.",
    visualType: "pandas",
    visualDescription: "Pandas Data Ecosystem showing CSV/SQL ingestion into DataFrames.",
    exampleCode: `import pandas as pd\n\n# Quick inspection of library version\nprint("Pandas version:", pd.__version__)`,
    tryItYourselfPrompt: "Import pandas as pd and print its version.",
    tryItYourselfStarter: `import pandas as pd\nprint(pd.__version__)`,
    tryItYourselfAssertion: "assert pd.__version__ is not None, 'Pandas imported correctly!'",
    quickCheckQuestions: [
      {
        question: "What are the two primary data structures provided by Pandas?",
        options: ["Vector & Matrix", "Series & DataFrame", "List & Dictionary", "Table & Grid"],
        correctIdx: 1,
        explanation: "Series (1D labeled array) and DataFrame (2D labeled table) form the core of Pandas."
      }
    ],
    keyTakeaways: [
      "Pandas builds on top of NumPy arrays, providing labeled axes (rows and columns).",
      "Essential tool for data cleaning, EDA, joins, and feature preparation."
    ],
    mentorQuestion: "How do explicit row/column labels in Pandas improve upon index-based array access in pure NumPy?"
  },
  {
    id: "pandas_series",
    title: "2. Series",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "A Pandas Series is a one-dimensional labeled array capable of holding numbers, text strings, or dates with a custom index. Think of a Series as a single column in a spreadsheet where each entry has an explicit name or row label. In this lesson, you will learn how to create a Series, assign custom labels, and access elements by their label or position.",
    visualType: "pandas",
    visualDescription: "Series Visualizer mapping explicit custom index keys to values.",
    exampleCode: `import pandas as pd\n\nsales = pd.Series([120, 250, 310], index=["Jan", "Feb", "Mar"], name="Revenue")\nprint(sales)\nprint("February sales:", sales["Feb"])`,
    tryItYourselfPrompt: "Create a Series 's' with values [10, 20, 30] and custom index ['a', 'b', 'c']. Access 'b'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 20, 30], index=['a', 'b', 'c'])\nval_b = s['b']\nprint("Value at b:", val_b)`,
    tryItYourselfAssertion: "assert val_b == 20, 'val_b should equal 20!'",
    quickCheckQuestions: [
      {
        question: "What component distinguishes a Pandas Series from a 1D NumPy array?",
        options: ["Homogeneous data enforcement", "An explicit, customizable Index label system", "Immutability"],
        correctIdx: 1,
        explanation: "A Series pairs data values with explicit, index labels."
      }
    ],
    keyTakeaways: [
      "Series store 1D labeled data.",
      "Access elements using label keys (`s['Jan']`) or positional offsets (`s.iloc[0]`)."
    ],
    mentorQuestion: "What happens when you perform vector addition on two Pandas Series with misaligned index labels?"
  },
  {
    id: "pandas_dataframes",
    title: "3. DataFrames",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "7 min",
    shortIntro: "A DataFrame is a two-dimensional table made of labeled rows and columns, just like a sheet in Excel or a SQL table. DataFrames are the central tool for data science because they can hold different data types across multiple columns at the same time. In this lesson, you will learn how DataFrames are structured, how to inspect their shapes, and how to view basic summaries.",
    visualType: "pandas",
    visualDescription: "2D DataFrame Grid with row index labels and named columns.",
    exampleCode: `import pandas as pd\n\ndata = {\n    "Name": ["Alice", "Bob", "Charlie"],\n    "Age": [25, 30, 35],\n    "Salary": [70000, 85000, 92000]\n}\ndf = pd.DataFrame(data)\nprint(df)\nprint("Shape:", df.shape)`,
    tryItYourselfPrompt: "Create a DataFrame 'df' with columns 'Product': ['A', 'B'] and 'Price': [100, 200].",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Product": ["A", "B"], "Price": [100, 200]})\nprint(df)`,
    tryItYourselfAssertion: "assert 'Product' in df.columns and 'Price' in df.columns, 'Create DataFrame df correctly!'",
    quickCheckQuestions: [
      {
        question: "In a DataFrame, what does `df.shape` return?",
        options: ["(rows, columns)", "(columns, rows)", "Total cell count"],
        correctIdx: 0,
        explanation: "`.shape` returns a tuple containing `(number_of_rows, number_of_columns)`."
      }
    ],
    keyTakeaways: [
      "DataFrames store tabular data with heterogenous column types.",
      "Key attributes include `.columns`, `.index`, `.shape`, and `.dtypes`."
    ],
    mentorQuestion: "How do Pandas DataFrames streamline multi-column data transformations compared to standard lists of dictionaries?"
  },
  {
    id: "pandas_creating",
    title: "4. Creating DataFrames",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Creating DataFrames from scratch allows you to turn Python dictionaries, lists, and NumPy arrays into structured tables. This skill is helpful when preparing test datasets, converting raw API responses into tables, or logging experimental results. In this lesson, you will learn multiple ways to build DataFrames and inspect their structure using methods like head and info.",
    visualType: "pandas",
    visualDescription: "DataFrame Constructor flow mapping dictionaries to table columns.",
    exampleCode: `import pandas as pd\nimport numpy as np\n\n# From NumPy matrix\nmat = np.random.randint(10, 100, (3, 3))\ndf_mat = pd.DataFrame(mat, columns=["Col1", "Col2", "Col3"])\nprint(df_mat)`,
    tryItYourselfPrompt: "Create a DataFrame 'df' from a dict with key 'Score': [88, 92, 95] and inspect `df.info()`.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Score": [88, 92, 95]})\nprint(df.info())`,
    tryItYourselfAssertion: "assert len(df) == 3, 'df should have 3 rows!'",
    quickCheckQuestions: [
      {
        question: "Which method displays column datatypes and non-null memory counts for a DataFrame?",
        options: ["df.head()", "df.describe()", "df.info()", "df.dtypes()"],
        correctIdx: 2,
        explanation: "`df.info()` provides detailed summary information including datatypes and missing counts."
      }
    ],
    keyTakeaways: [
      "DataFrames accept dictionaries, lists, NumPy arrays, or Series input.",
      "Use `df.info()` and `df.head()` for immediate structural checks."
    ],
    mentorQuestion: "Why should `df.head()` be your first execution command when inspecting an unfamiliar dataset?"
  },
  {
    id: "pandas_io",
    title: "5. Reading CSV and Excel",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "7 min",
    shortIntro: "Loading data from external files such as CSV files and Excel spreadsheets is the starting point of almost every data analysis project. Real-world business data is usually saved on disk, and Pandas allows you to import thousands of records into memory with a single command. In this lesson, you will learn how to use pd.read_csv and pd.read_excel to load and inspect external files.",
    visualType: "pandas",
    visualDescription: "Disk File Ingestion diagram reading CSV bytes into DataFrame memory.",
    exampleCode: `import pandas as pd\nimport io\n\n# Simulated CSV string stream\ncsv_data = """CustomerID,Region,Sales\nC101,North,250.5\nC102,South,180.0\nC103,North,320.0"""\n\ndf = pd.read_csv(io.StringIO(csv_data))\nprint(df.head())`,
    tryItYourselfPrompt: "Inspect the first 2 rows of DataFrame df using df.head(2) and store in 'head_df'.",
    tryItYourselfStarter: `import pandas as pd\nimport io\ndf = pd.read_csv(io.StringIO("A,B\\n1,2\\n3,4\\n5,6"))\nhead_df = df.head(2)\nprint(head_df)`,
    tryItYourselfAssertion: "assert len(head_df) == 2, 'head_df should contain exactly 2 rows!'",
    quickCheckQuestions: [
      {
        question: "Which Pandas function is used to load data from comma-separated values files?",
        options: ["pd.load_csv()", "pd.read_csv()", "pd.import_csv()", "pd.parse_csv()"],
        correctIdx: 1,
        explanation: "`pd.read_csv()` ingests CSV data directly into a DataFrame."
      }
    ],
    keyTakeaways: [
      "`pd.read_csv()` loads tabular disk files into Pandas DataFrames.",
      "Control parsing behavior using parameters like `sep=','`, `index_col=0`, and `usecols`."
    ],
    mentorQuestion: "How would you handle a large 10GB CSV file that exceeds available RAM when using `pd.read_csv()`?"
  },
  {
    id: "pandas_selection",
    title: "6. Selecting Rows and Columns",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Selecting specific rows and columns allows you to focus only on the variables and records that matter for your analysis. Large datasets often have dozens of columns, but you usually only need a few to answer a specific business question. In this lesson, you will learn how to select single columns, extract multiple columns as subsets, and slice rows safely.",
    visualType: "pandas",
    visualDescription: "Column & Row Slicing Matrix highlighter.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Name": ["Alice", "Bob", "Charlie"],\n    "Department": ["HR", "Tech", "Sales"],\n    "Salary": [65000, 95000, 80000]\n})\n\nsalaries = df["Salary"]             # Single Series\nsubset = df[["Name", "Salary"]]      # DataFrame subset\nprint(subset)`,
    tryItYourselfPrompt: "Given df with columns 'A', 'B', 'C', select columns 'A' and 'C' into 'subset_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"A": [1, 2], "B": [3, 4], "C": [5, 6]})\nsubset_df = df[["A", "C"]]\nprint(subset_df)`,
    tryItYourselfAssertion: "assert list(subset_df.columns) == ['A', 'C'], 'subset_df should contain columns A and C!'",
    quickCheckQuestions: [
      {
        question: "What object type is returned when selecting a single column using single bracket `df['Salary']`?",
        options: ["DataFrame", "Series", "List", "NumPy Array"],
        correctIdx: 1,
        explanation: "Selecting a single column with single brackets yields a Pandas Series."
      }
    ],
    keyTakeaways: [
      "Use double brackets `df[['a', 'b']]` to select multiple columns as a DataFrame subset.",
      "Single bracket `df['col']` extracts a single Series."
    ],
    mentorQuestion: "Why does passing a list of column names inside brackets return a DataFrame rather than a Series?"
  },
  {
    id: "pandas_loc_iloc",
    title: "7. loc and iloc",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Pandas provides two main indexing tools: loc for selecting data by text labels and iloc for selecting data by numeric positions. Understanding the distinction between labels and integer positions helps you avoid slicing bugs and access exact data cells reliably. In this lesson, you will learn how and when to use loc and iloc to pinpoint rows and columns.",
    visualType: "pandas",
    visualDescription: "Locator Diagram comparing label-based .loc vs zero-indexed integer .iloc.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "City": ["NYC", "London", "Tokyo"],\n    "Pop": [8.4, 8.9, 13.9]\n}, index=["US", "UK", "JP"])\n\nprint("loc label US:\\n", df.loc["US"])\nprint("iloc position 0:\\n", df.iloc[0])`,
    tryItYourselfPrompt: "Use df.iloc[1, 0] to select element at row position 1, col position 0 into 'val'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"X": [10, 20, 30], "Y": [100, 200, 300]})\nval = df.iloc[1, 0]\nprint(val)`,
    tryItYourselfAssertion: "assert val == 20, 'val should equal 20!'",
    quickCheckQuestions: [
      {
        question: "Which indexer strictly uses integer positions, ignoring custom index labels?",
        options: [".loc", ".iloc", ".ix", ".at"],
        correctIdx: 1,
        explanation: "`.iloc` relies exclusively on integer positional offsets (0 to N-1)."
      }
    ],
    keyTakeaways: [
      "`.loc` works with explicit row and column text labels.",
      "`.iloc` works strictly with zero-based integer index positions."
    ],
    mentorQuestion: "If a DataFrame index contains integer labels `[101, 102, 103]`, how will `df.loc[101]` behave differently than `df.iloc[101]`?"
  },
  {
    id: "pandas_filtering",
    title: "8. Filtering Data",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Filtering allows you to extract specific rows from a DataFrame that match chosen conditions, such as high-spending customers or orders from a specific city. Instead of manually scanning a spreadsheet, conditional filtering lets you isolate records instantly with boolean logic. In this lesson, you will learn how to filter data using single and multiple conditions combined with logical operators.",
    visualType: "pandas",
    visualDescription: "Boolean Row Filter diagram removing non-matching data rows.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Product": ["Laptop", "Mouse", "Monitor", "Keyboard"],\n    "Price": [1200, 25, 300, 75],\n    "InStock": [True, True, False, True]\n})\n\nfiltered = df[(df["Price"] > 50) & (df["InStock"] == True)]\nprint(filtered)`,
    tryItYourselfPrompt: "Filter df for rows where Price > 100, storing result in 'expensive_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Item": ["A", "B", "C"], "Price": [50, 150, 200]})\nexpensive_df = df[df["Price"] > 100]\nprint(expensive_df)`,
    tryItYourselfAssertion: "assert len(expensive_df) == 2, 'expensive_df should contain 2 items!'",
    quickCheckQuestions: [
      {
        question: "Which operator represents logical AND when combining multiple Pandas DataFrame conditions?",
        options: ["and", "&", "&&", "AND"],
        correctIdx: 1,
        explanation: "Pandas requires bitwise `&` for element-wise condition evaluation across Series."
      }
    ],
    keyTakeaways: [
      "Wrap each condition in parentheses: `(cond1) & (cond2)`.",
      "Use `isin([val1, val2])` for matching multiple values."
    ],
    mentorQuestion: "Why does standard Python `and` throw a ValueError when used on Pandas boolean Series?"
  },
  {
    id: "pandas_sorting",
    title: "9. Sorting Data",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Sorting allows you to organize your data rows in ascending or descending order based on one or more column values. Sorting is critical for identifying top-performing products, finding the lowest scores, or putting chronological records in sequence. In this lesson, you will learn how to use sort_values and sort_index to arrange table data cleanly.",
    visualType: "pandas",
    visualDescription: "Data Row Sorter reordering table rows by value.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Student": ["Alice", "Bob", "Charlie", "David"],\n    "Score": [88, 95, 72, 91]\n})\n\nsorted_df = df.sort_values(by="Score", ascending=False)\nprint(sorted_df)`,
    tryItYourselfPrompt: "Sort df by 'Sales' descending using df.sort_values(by='Sales', ascending=False) into 'sorted_sales'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Month": ["Jan", "Feb", "Mar"], "Sales": [100, 300, 200]})\nsorted_sales = df.sort_values(by="Sales", ascending=False)\nprint(sorted_sales)`,
    tryItYourselfAssertion: "assert sorted_sales.iloc[0]['Sales'] == 300, 'Top sales row should equal 300!'",
    quickCheckQuestions: [
      {
        question: "Which parameter controls ascending vs descending order in `sort_values()`?",
        options: ["order='desc'", "ascending=False", "reverse=True", "sort='down'"],
        correctIdx: 1,
        explanation: "Set `ascending=False` for descending order."
      }
    ],
    keyTakeaways: [
      "Use `sort_values()` to order rows by column content.",
      "Use `reset_index(drop=True)` after sorting to re-index rows cleanly."
    ],
    mentorQuestion: "Why is resetting row indices important after performing heavy row sorting or filtering operations?"
  },
  {
    id: "pandas_columns",
    title: "10. Adding and Removing Columns",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Adding new calculated columns and dropping unnecessary columns are fundamental steps in preparing datasets for analysis. For example, you can calculate total revenue by multiplying quantity by unit price and drop outdated temporary columns. In this lesson, you will learn how to create derived features using vectorized math and remove unwanted columns with drop.",
    visualType: "pandas",
    visualDescription: "Column Addition & Deletion Pipeline animation.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Price": [100, 200, 300],\n    "Qty": [2, 1, 4],\n    "Tax": [5, 10, 15]\n})\n\ndf["Subtotal"] = df["Price"] * df["Qty"]\ndf["GrandTotal"] = df["Subtotal"] + df["Tax"]\ndf_clean = df.drop(columns=["Tax"])\nprint(df_clean)`,
    tryItYourselfPrompt: "Given df with 'A'=10 and 'B'=5, create column 'C' = 'A' + 'B'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"A": [10, 20], "B": [5, 15]})\ndf["C"] = df["A"] + df["B"]\nprint(df)`,
    tryItYourselfAssertion: "assert 'C' in df.columns and df['C'].iloc[0] == 15, 'Column C should be added correctly!'",
    quickCheckQuestions: [
      {
        question: "Which parameter in `df.drop()` ensures column removal rather than row removal?",
        options: ["axis=0", "axis=1 or columns=['col']", "inplace=True", "drop_type='col'"],
        correctIdx: 1,
        explanation: "Specify `columns=['col']` or `axis=1` to target columns."
      }
    ],
    keyTakeaways: [
      "Assign new column features using vector mathematical calculations.",
      "Drop unneeded columns with `df.drop(columns=['unwanted_col'])`."
    ],
    mentorQuestion: "How does vector column assignment prevent slow row-by-row iteration when engineering new feature variables?"
  },
  {
    id: "pandas_groupby",
    title: "11. GroupBy and Aggregation",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "8 min",
    shortIntro: "The GroupBy operation follows the Split-Apply-Combine workflow to group records by categories and calculate summary statistics for each group. For instance, you can calculate the total revenue or average order value for every region with just one line of code. In this lesson, you will learn how to group datasets by categories and apply multiple aggregation functions.",
    visualType: "pandas",
    visualDescription: "Split-Apply-Combine Diagram splitting DataFrame into groups, applying sums, and combining results.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Category": ["Tech", "Tech", "Office", "Office"],\n    "Sales": [500, 700, 200, 300]\n})\n\ngrouped = df.groupby("Category")["Sales"].sum().reset_index()\nprint(grouped)`,
    tryItYourselfPrompt: "Group df by 'Region' and compute average 'Revenue', resetting index into 'region_avg'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Region": ["North", "North", "South"], "Revenue": [100, 200, 300]})\nregion_avg = df.groupby("Region")["Revenue"].mean().reset_index()\nprint(region_avg)`,
    tryItYourselfAssertion: "assert region_avg.loc[region_avg['Region']=='North', 'Revenue'].values[0] == 150.0, 'North revenue average should equal 150.0!'",
    quickCheckQuestions: [
      {
        question: "What are the three steps in a GroupBy workflow?",
        options: ["Parse - Convert - Save", "Split - Apply - Combine", "Select - Filter - Order"],
        correctIdx: 1,
        explanation: "GroupBy splits data into groups, applies aggregation functions, and combines results."
      }
    ],
    keyTakeaways: [
      "GroupBy enables categorical aggregations (sum, mean, count, std).",
      "Use `.agg()` to apply multiple distinct aggregation functions simultaneously."
    ],
    mentorQuestion: "How does `groupby().agg()` mirror the functionality of SQL `GROUP BY` clauses?"
  },
  {
    id: "pandas_merge",
    title: "12. Merge, Join and Concatenate",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "8 min",
    shortIntro: "Merging and concatenating allow you to combine information from multiple tables into a single comprehensive dataset. Real-world databases often split customer profiles and order histories into separate tables that must be joined together on a common key. In this lesson, you will learn how to perform inner, left, right, and outer merges as well as vertical concatenations.",
    visualType: "pandas",
    visualDescription: "Relational Join Venn diagram illustrating Inner, Left, Right, and Outer joins.",
    exampleCode: `import pandas as pd\n\nusers = pd.DataFrame({"userID": [1, 2, 3], "Name": ["Alice", "Bob", "Charlie"]})\norders = pd.DataFrame({"userID": [1, 2], "Amount": [250, 400]})\n\nmerged = pd.merge(users, orders, on="userID", how="inner")\nprint(merged)`,
    tryItYourselfPrompt: "Merge df1 and df2 on 'id' using how='inner', saving in 'merged_df'.",
    tryItYourselfStarter: `import pandas as pd\ndf1 = pd.DataFrame({"id": [1, 2], "Val1": ["A", "B"]})\ndf2 = pd.DataFrame({"id": [2, 3], "Val2": ["X", "Y"]})\nmerged_df = pd.merge(df1, df2, on="id", how="inner")\nprint(merged_df)`,
    tryItYourselfAssertion: "assert len(merged_df) == 1 and merged_df.iloc[0]['id'] == 2, 'merged_df should contain matching id 2!'",
    quickCheckQuestions: [
      {
        question: "Which join type returns all records from the left DataFrame regardless of matches in the right DataFrame?",
        options: ["inner", "left", "right", "outer"],
        correctIdx: 1,
        explanation: "`how='left'` preserves all rows from the left table, filling missing right matches with NaN."
      }
    ],
    keyTakeaways: [
      "`pd.merge()` performs SQL-style relational joins.",
      "`pd.concat()` stacks DataFrames vertically or aligns them horizontally."
    ],
    mentorQuestion: "What happens to row counts during a 1-to-many join vs a many-to-many join in Pandas?"
  },
  {
    id: "pandas_pivot",
    title: "13. Pivot Tables",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Pivot tables reorganize and summarize data by turning rows into columns to create clean multi-dimensional summary reports. They are widely used in business analytics to compare sales across different years and product categories simultaneously. In this lesson, you will learn how to use pivot_table to reshape long tables into readable summary grids.",
    visualType: "pandas",
    visualDescription: "Pivot Table Matrix transformer reorganizing long rows into 2D summary matrix.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "Year": [2025, 2025, 2026, 2026],\n    "Region": ["North", "South", "North", "South"],\n    "Sales": [100, 150, 200, 250]\n})\n\npivot = df.pivot_table(index="Year", columns="Region", values="Sales", aggfunc="sum")\nprint(pivot)`,
    tryItYourselfPrompt: "Create a pivot table from df with index='Year', columns='Category', values='Sales', aggfunc='sum'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Year": [2026, 2026], "Category": ["A", "B"], "Sales": [50, 70]})\npivot = df.pivot_table(index="Year", columns="Category", values="Sales", aggfunc="sum")\nprint(pivot)`,
    tryItYourselfAssertion: "assert 'A' in pivot.columns and 'B' in pivot.columns, 'Check pivot table columns!'",
    quickCheckQuestions: [
      {
        question: "What function pivots long categorical datasets into 2D analytical matrix reports?",
        options: ["df.melt()", "df.pivot_table()", "df.groupby()", "df.transpose()"],
        correctIdx: 1,
        explanation: "`df.pivot_table()` summarizes and reorganizes multidimensional data."
      }
    ],
    keyTakeaways: [
      "Pivot tables restructure data from long format to wide matrix format.",
      "`aggfunc` defaults to `'mean'` but accepts `'sum'`, `'count'`, or custom functions."
    ],
    mentorQuestion: "How does `df.melt()` perform the exact inverse operation of `df.pivot_table()`?"
  },
  {
    id: "pandas_apply",
    title: "14. Apply and Lambda",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "The apply method allows you to execute custom Python functions or quick lambda expressions across every row or column of a DataFrame. This is useful when applying unique business rules, custom text formatting, or complex conditions that built-in functions do not cover. In this lesson, you will learn how to use apply and lambda functions to transform your data flexibly.",
    visualType: "pandas",
    visualDescription: "Element-wise Function Mapping pipeline executing custom functions across Series items.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({"Salary": [45000, 80000, 120000]})\n\n# Categorize salary bracket using lambda\ndf["Bracket"] = df["Salary"].apply(lambda s: "High" if s > 75000 else "Standard")\nprint(df)`,
    tryItYourselfPrompt: "Use df['Score'].apply(lambda x: x + 5) to boost scores by 5 points into column 'Boosted'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Score": [70, 80, 90]})\ndf["Boosted"] = df["Score"].apply(lambda x: x + 5)\nprint(df)`,
    tryItYourselfAssertion: "assert df['Boosted'].iloc[0] == 75, 'Boosted score should equal 75!'",
    quickCheckQuestions: [
      {
        question: "When should you prefer native vectorized Pandas calculations over `.apply(lambda)`?",
        options: ["Always prefer apply()", "Whenever a built-in vectorized method exists, as vectorization is significantly faster", "Vectorized methods do not exist in Pandas"],
        correctIdx: 1,
        explanation: "Built-in vectorized methods execute in compiled C, making them much faster than `.apply()`."
      }
    ],
    keyTakeaways: [
      "Use `.apply()` for custom business logic that cannot be vectorized natively.",
      "Lambda functions provide quick one-line row or element transformations."
    ],
    mentorQuestion: "Why is passing `axis=1` to `.apply()` useful when calculating new columns based on multiple row values?"
  },
  {
    id: "pandas_challenge",
    title: "15. Pandas Mini Challenge",
    group: "Data Science",
    category: "Data Science",
    topicName: "Pandas",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Test your data manipulation skills with an end-to-end retail business analytics challenge. You will work with sales data to clean records, group revenue by geographic region, and identify the highest-earning product categories. In this mini challenge, you will combine filtering, grouping, aggregation, and sorting to generate actionable business insights.",
    visualType: "pandas",
    visualDescription: "Retail Analytics Pipeline Dashboard summarizing regional sales and top product rankings.",
    exampleCode: `import pandas as pd\n\ndata = {\n    "Region": ["North", "South", "North", "South", "East"],\n    "Category": ["Tech", "Tech", "Office", "Office", "Tech"],\n    "Sales": [1200, 800, 300, 450, 1500]\n}\ndf = pd.DataFrame(data)\n\nsummary = df.groupby("Region")["Sales"].agg(["sum", "mean", "count"]).reset_index()\nprint("Regional Sales Summary:\\n", summary)`,
    tryItYourselfPrompt: "Given sales_df, calculate total Sales per Region into 'region_totals'.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Region": ["East", "East", "West"], "Sales": [100, 200, 300]})\nregion_totals = df.groupby("Region")["Sales"].sum().reset_index()\nprint(region_totals)`,
    tryItYourselfAssertion: "assert region_totals.loc[region_totals['Region']=='East', 'Sales'].values[0] == 300, 'East sales sum should equal 300!'",
    quickCheckQuestions: [
      {
        question: "In complex analytical data workflows, why is chained method syntax (`df.groupby().sum().reset_index()`) common?",
        options: ["It reduces execution speed", "It provides a clear sequential pipeline transformation", "It deletes original data"],
        correctIdx: 1,
        explanation: "Method chaining flows data clearly through sequential transformation stages."
      }
    ],
    keyTakeaways: [
      "Combine filtering, GroupBy aggregations, and sorting to extract actionable business insights.",
      "Pandas serves as the operational backbone for real-world Data Science."
    ],
    mentorQuestion: "How do clean Pandas analytical data pipelines transition directly into production data engineering pipelines?"
  }
];
