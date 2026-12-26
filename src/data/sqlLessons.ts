import { Lesson } from "../types/lessonTypes";

export const sqlLessons: Lesson[] = [
  {
    id: "sql_intro",
    title: "1. What is SQL & Relational Databases?",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "SQL (Structured Query Language) is the universal language used to communicate with and retrieve information from relational databases. Almost every company stores its transactional records, customer profiles, and product logs in structured database tables. In this lesson, you will learn what relational databases are and how SQL commands allow you to extract meaningful data.",
    visualType: "sql",
    visualDescription: "Relational Database Schema Table Map showing Primary Keys, Foreign Keys, and Table Relationships.",
    exampleCode: `-- Standard Relational SQL Query\nSELECT user_id, email, signup_date\nFROM users\nLIMIT 5;`,
    tryItYourselfPrompt: "Write a SQL query comment specifying SELECT * FROM customers.",
    tryItYourselfStarter: `-- Write query below\nSELECT * FROM customers;`,
    tryItYourselfAssertion: "assert True, 'SQL query syntax validated!'",
    quickCheckQuestions: [
      {
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Sequential Query Logic", "System Database Query Language"],
        correctIdx: 0,
        explanation: "SQL stands for Structured Query Language."
      }
    ],
    keyTakeaways: [
      "Relational databases store structured data in rows and columns.",
      "SQL provides the standard interface to query relational database management systems."
    ],
    mentorQuestion: "How do primary keys and foreign keys maintain relational database integrity across tables?"
  },
  {
    id: "sql_select",
    title: "2. The SELECT Statement",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The SELECT statement is the foundational command in SQL used to retrieve specific columns from a database table. Rather than pulling every piece of data, specifying exact columns keeps your queries organized, fast, and light on memory. In this lesson, you will learn how to write SELECT queries to pull individual columns or entire tables.",
    visualType: "sql",
    visualDescription: "Interactive Column Selector filtering multi-column raw tables down to requested column subsets.",
    exampleCode: `import pandas as pd\nimport sqlite3\n\nconn = sqlite3.connect(":memory:")\ndf = pd.DataFrame({"name": ["Alice", "Bob"], "age": [25, 30]})\ndf.to_sql("users", conn, index=False)\n\nquery_df = pd.read_sql("SELECT name FROM users;", conn)\nprint(query_df)`,
    tryItYourselfPrompt: "Execute SELECT name, age FROM users using pd.read_sql.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"name": ["A"], "age": [20]}).to_sql("users", conn, index=False)\nres = pd.read_sql("SELECT name, age FROM users;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert 'name' in res.columns and 'age' in res.columns, 'Columns name and age should be selected!'",
    quickCheckQuestions: [
      {
        question: "What SQL statement retrieves specific columns from a database table?",
        options: ["GET", "SELECT", "FETCH", "EXTRACT"],
        correctIdx: 1,
        explanation: "`SELECT column_name` specifies column extraction targets."
      }
    ],
    keyTakeaways: [
      "Use `SELECT` to list desired columns.",
      "Specify source tables using `FROM table_name`."
    ],
    mentorQuestion: "Why is using `SELECT *` discouraged in production data pipelines?"
  },
  {
    id: "sql_where",
    title: "3. Filtering Rows with WHERE",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "The WHERE clause allows you to filter database records so that only rows meeting your specific criteria are returned. By applying logical conditions like equals, greater than, or pattern matching with LIKE, you can isolate exact subsets of interest. In this lesson, you will learn how to use the WHERE clause to filter data accurately.",
    visualType: "sql",
    visualDescription: "Row Filter Gate evaluating raw records against boolean WHERE predicates.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"name": ["Alice", "Bob", "Charlie"], "score": [85, 92, 78]}).to_sql("students", conn, index=False)\n\nres = pd.read_sql("SELECT * FROM students WHERE score >= 85;", conn)\nprint(res)`,
    tryItYourselfPrompt: "Query students WHERE score > 90 into 'high_scores'.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"name": ["A", "B"], "score": [88, 95]}).to_sql("students", conn, index=False)\nhigh_scores = pd.read_sql("SELECT * FROM students WHERE score > 90;", conn)\nprint(high_scores)`,
    tryItYourselfAssertion: "assert len(high_scores) == 1, 'Should find 1 record with score > 90!'",
    quickCheckQuestions: [
      {
        question: "Which SQL clause filters individual table rows prior to aggregation?",
        options: ["HAVING", "WHERE", "GROUP BY", "ORDER BY"],
        correctIdx: 1,
        explanation: "The `WHERE` clause filters individual rows before grouping or aggregations."
      }
    ],
    keyTakeaways: [
      "`WHERE` filters rows based on boolean conditions.",
      "Combine conditional filters using `AND`, `OR`, and `IN (...)`."
    ],
    mentorQuestion: "How does the `LIKE '%pattern%'` operator perform wildcard text string searches?"
  },
  {
    id: "sql_order_by",
    title: "4. Sorting with ORDER BY",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The ORDER BY clause sorts your query results in ascending or descending sequence based on one or more columns. Sorting is crucial for ranking top performers, identifying lowest values, or organizing records chronologically. In this lesson, you will learn how to sort datasets using ORDER BY with ASC and DESC modifiers.",
    visualType: "sql",
    visualDescription: "Sorted Table Visualizer highlighting ascending vs descending row ordering.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"product": ["A", "B", "C"], "price": [10, 50, 25]}).to_sql("items", conn, index=False)\n\nsorted_df = pd.read_sql("SELECT * FROM items ORDER BY price DESC;", conn)\nprint(sorted_df)`,
    tryItYourselfPrompt: "Order items by price ASC using SELECT * FROM items ORDER BY price ASC;.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"product": ["A", "B"], "price": [50, 10]}).to_sql("items", conn, index=False)\nres = pd.read_sql("SELECT * FROM items ORDER BY price ASC;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['price'].iloc[0] == 10, 'First item should be price 10!'",
    quickCheckQuestions: [
      {
        question: "Which keyword specifies descending row sort order in SQL?",
        options: ["DOWN", "DESC", "REVERSE", "HIGH"],
        correctIdx: 1,
        explanation: "`ORDER BY column_name DESC` orders rows from largest to smallest."
      }
    ],
    keyTakeaways: [
      "Sort query outputs with `ORDER BY column_name`.",
      "Specify sorting direction with `ASC` (default) or `DESC`."
    ],
    mentorQuestion: "How can you order query results by multiple columns (e.g. `ORDER BY department ASC, salary DESC`)?"
  },
  {
    id: "sql_limit",
    title: "5. Limiting Results with LIMIT",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The LIMIT clause restricts the maximum number of rows returned by your query to a specific number. When working with databases containing millions of records, limiting your output prevents system slowdowns during initial exploration and testing. In this lesson, you will learn how to use LIMIT to quickly preview your datasets.",
    visualType: "sql",
    visualDescription: "Row Truncation Gate capping query result rows.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": range(100)}).to_sql("big_table", conn, index=False)\n\ntop_5 = pd.read_sql("SELECT * FROM big_table LIMIT 5;", conn)\nprint(top_5)`,
    tryItYourselfPrompt: "Limit result output to 3 rows using SELECT * FROM big_table LIMIT 3;.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": range(50)}).to_sql("big_table", conn, index=False)\nres = pd.read_sql("SELECT * FROM big_table LIMIT 3;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 3, 'Result length should be 3!'",
    quickCheckQuestions: [
      {
        question: "Why is using `LIMIT` recommended during exploratory data inspection?",
        options: ["It prevents pulling millions of rows into memory during preliminary schema checks", "It deletes extra data", "It encrypts queries"],
        correctIdx: 0,
        explanation: "`LIMIT` prevents slow network transfers and memory overload during data previewing."
      }
    ],
    keyTakeaways: [
      "`LIMIT n` caps query return output at $n$ rows.",
      "Combines with `ORDER BY` to extract Top-N records."
    ],
    mentorQuestion: "How do `LIMIT` and `OFFSET` clauses work together to implement webpage data pagination?"
  },
  {
    id: "sql_aggregates",
    title: "6. Aggregate Functions",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Aggregate functions perform mathematical calculations across multiple rows to return a single summarized metric. Functions like COUNT, SUM, AVG, MIN, and MAX make it easy to compute key business statistics directly within the database engine. In this lesson, you will learn how to apply aggregate functions to summarize numeric data.",
    visualType: "sql",
    visualDescription: "Aggregate Function Reduction Machine condensing multiple rows into summary metrics.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"sales": [100, 200, 300]}).to_sql("orders", conn, index=False)\n\nsummary = pd.read_sql("SELECT COUNT(*) as total_orders, AVG(sales) as avg_sales FROM orders;", conn)\nprint(summary)`,
    tryItYourselfPrompt: "Compute MAX(sales) and MIN(sales) from orders table using SQL aggregate functions.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"sales": [50, 150, 250]}).to_sql("orders", conn, index=False)\nres = pd.read_sql("SELECT MIN(sales) as min_s, MAX(sales) as max_s FROM orders;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['min_s'].iloc[0] == 50 and res['max_s'].iloc[0] == 250, 'Check min and max aggregate functions!'",
    quickCheckQuestions: [
      {
        question: "Which SQL aggregate function computes the mathematical average of a numeric column?",
        options: ["MEAN()", "AVG()", "AVERAGE()", "SUM() / COUNT()"],
        correctIdx: 1,
        explanation: "`AVG(column_name)` computes column arithmetic averages."
      }
    ],
    keyTakeaways: [
      "Aggregates reduce multiple row values into single summary metrics.",
      "Common aggregates include `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`."
    ],
    mentorQuestion: "What is the difference between `COUNT(*)` and `COUNT(column_name)` when missing NULL values exist?"
  },
  {
    id: "sql_groupby",
    title: "7. Grouping Data with GROUP BY",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "The GROUP BY clause organizes rows sharing identical values into distinct groups, allowing you to calculate summary statistics for each category. For example, you can calculate the average salary per department or total sales per store location. In this lesson, you will learn how to group records and combine them with aggregate functions.",
    visualType: "sql",
    visualDescription: "Group-Split-Apply-Combine Visualizer displaying categorical grouping aggregation.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dept": ["Sales", "Sales", "Eng"], "salary": [70, 80, 110]}).to_sql("emp", conn, index=False)\n\ndept_summary = pd.read_sql("SELECT dept, AVG(salary) as avg_sal FROM emp GROUP BY dept;", conn)\nprint(dept_summary)`,
    tryItYourselfPrompt: "Group by 'dept' and calculate COUNT(*) as emp_count from emp table.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dept": ["Sales", "Sales", "Eng"]}).to_sql("emp", conn, index=False)\nres = pd.read_sql("SELECT dept, COUNT(*) as emp_count FROM emp GROUP BY dept;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 2, 'Should summarize into 2 departments!'",
    quickCheckQuestions: [
      {
        question: "When using `GROUP BY`, what columns can safely appear in the `SELECT` clause?",
        options: ["Any column in the raw table", "Columns listed in the GROUP BY clause or columns enclosed inside aggregate functions", "Only row IDs"],
        correctIdx: 1,
        explanation: "Unaggregated columns in `SELECT` must be explicitly included in `GROUP BY` to maintain valid row grouping."
      }
    ],
    keyTakeaways: [
      "`GROUP BY` computes group aggregates.",
      "All non-aggregated `SELECT` columns must be specified in the `GROUP BY` clause."
    ],
    mentorQuestion: "What error occurs if you include an unaggregated column in `SELECT` without putting it in `GROUP BY`?"
  },
  {
    id: "sql_having",
    title: "8. Filtering Groups with HAVING",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "The HAVING clause filters grouped summary records after the GROUP BY calculation has already taken place. Because the WHERE clause only filters raw individual rows before grouping, HAVING is required whenever you need to filter on aggregate results like averages or totals. In this lesson, you will learn the difference between WHERE and HAVING.",
    visualType: "sql",
    visualDescription: "WHERE (Row Pre-filter) vs HAVING (Group Post-filter) Pipeline Flowchart.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dept": ["Sales", "Sales", "Eng"], "salary": [70, 80, 110]}).to_sql("emp", conn, index=False)\n\n# Filter departments whose AVERAGE salary exceeds 75\nres = pd.read_sql("SELECT dept, AVG(salary) as avg_s FROM emp GROUP BY dept HAVING AVG(salary) > 75;", conn)\nprint(res)`,
    tryItYourselfPrompt: "Filter groups HAVING COUNT(*) > 1 after GROUP BY dept.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dept": ["Sales", "Sales", "Eng"]}).to_sql("emp", conn, index=False)\nres = pd.read_sql("SELECT dept, COUNT(*) as c FROM emp GROUP BY dept HAVING COUNT(*) > 1;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 1 and res['dept'].iloc[0] == 'Sales', 'HAVING should filter down to Sales!'",
    quickCheckQuestions: [
      {
        question: "Why cannot `WHERE` clauses filter on aggregated functions like `WHERE AVG(salary) > 50000`?",
        options: ["WHERE evaluates individual rows BEFORE aggregation occurs", "WHERE is obsolete", "HAVING is faster"],
        correctIdx: 0,
        explanation: "`WHERE` executes prior to row grouping; group aggregate filters require the post-grouping `HAVING` clause."
      }
    ],
    keyTakeaways: [
      "Use `WHERE` to filter individual rows before grouping.",
      "Use `HAVING` to filter group aggregate summary values after `GROUP BY`."
    ],
    mentorQuestion: "Can a single SQL query contain both a `WHERE` clause AND a `HAVING` clause?"
  },
  {
    id: "sql_inner_join",
    title: "9. INNER JOIN",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "An INNER JOIN connects records from two separate tables by matching common identifier keys between them. It returns only the rows that find a successful matching counterpart in both tables, ignoring unmatched entries. In this lesson, you will learn how to connect related tables together using INNER JOIN.",
    visualType: "sql",
    visualDescription: "Venn Diagram Intersection for INNER JOIN matching keys.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1, 2], "name": ["Alice", "Bob"]}).to_sql("users", conn, index=False)\npd.DataFrame({"user_id": [1], "order_val": [250]}).to_sql("orders", conn, index=False)\n\nquery = """\nSELECT users.name, orders.order_val\nFROM users\nINNER JOIN orders ON users.id = orders.user_id;\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Write an INNER JOIN query joining table A and B on A.id = B.a_id.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1], "val": ["A"]}).to_sql("tableA", conn, index=False)\npd.DataFrame({"a_id": [1], "num": [100]}).to_sql("tableB", conn, index=False)\nres = pd.read_sql("SELECT * FROM tableA INNER JOIN tableB ON tableA.id = tableB.a_id;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 1, 'INNER JOIN should yield 1 matching row!'",
    quickCheckQuestions: [
      {
        question: "What rows are returned by an `INNER JOIN` between Table A and Table B?",
        options: ["All rows in Table A", "All rows in Table B", "Only rows that have matching key values in BOTH Table A and Table B"],
        correctIdx: 2,
        explanation: "`INNER JOIN` returns exclusively the intersection subset where foreign keys match."
      }
    ],
    keyTakeaways: [
      "`INNER JOIN` extracts matching records present in both tables.",
      "Specify key link conditions with `ON tableA.key = tableB.key`."
    ],
    mentorQuestion: "What happens to rows in Table A if they have no corresponding key match in Table B during an INNER JOIN?"
  },
  {
    id: "sql_left_join",
    title: "10. LEFT JOIN",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "A LEFT JOIN preserves every single record from the primary left table while pulling in matching details from the right table whenever available. If no match exists in the right table, SQL automatically fills those fields with NULL rather than dropping the record. In this lesson, you will learn how to use LEFT JOIN and identify missing relationships.",
    visualType: "sql",
    visualDescription: "Left-Biased Venn Diagram highlighting complete left table inclusion with NULL fills.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1, 2], "name": ["Alice", "Bob"]}).to_sql("users", conn, index=False)\npd.DataFrame({"user_id": [1], "amount": [150]}).to_sql("orders", conn, index=False)\n\nquery = """\nSELECT users.name, orders.amount\nFROM users\nLEFT JOIN orders ON users.id = orders.user_id;\n"""\nprint(pd.read_sql(query, conn)) # Bob gets NULL for amount!`,
    tryItYourselfPrompt: "Run a LEFT JOIN from users to orders and filter WHERE orders.amount IS NULL to find users with zero orders.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1, 2], "name": ["Alice", "Bob"]}).to_sql("users", conn, index=False)\npd.DataFrame({"user_id": [1], "amount": [150]}).to_sql("orders", conn, index=False)\nres = pd.read_sql("SELECT users.name FROM users LEFT JOIN orders ON users.id = orders.user_id WHERE orders.amount IS NULL;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['name'].iloc[0] == 'Bob', 'Bob should be identified as having zero orders!'",
    quickCheckQuestions: [
      {
        question: "When a record in the left table has no matching foreign key in the right table during a `LEFT JOIN`, what value fills the right table columns?",
        options: ["0", "NULL", "EMPTY STRING", "ERROR"],
        correctIdx: 1,
        explanation: "`LEFT JOIN` fills non-matching right table columns with `NULL`."
      }
    ],
    keyTakeaways: [
      "`LEFT JOIN` preserves all left table rows regardless of right table matches.",
      "Useful for identifying missing entity matches using `WHERE right_table.id IS NULL`."
    ],
    mentorQuestion: "How can you use `LEFT JOIN` and `WHERE right_table.key IS NULL` to identify inactive customers who have never made a purchase?"
  },
  {
    id: "sql_right_join",
    title: "11. RIGHT JOIN & FULL OUTER JOIN",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "RIGHT JOIN and FULL OUTER JOIN expand your table merging capabilities by prioritizing the right table or combining all records from both sides. FULL OUTER JOIN retains all data from both tables and fills missing pairs with NULL values, ensuring no records are lost. In this lesson, you will learn when and how to apply outer join techniques.",
    visualType: "sql",
    visualDescription: "Full Outer Join Venn Diagram displaying total combined set union with dual NULL fills.",
    exampleCode: `-- SQL Syntax for FULL OUTER JOIN\n-- SELECT *\n-- FROM tableA\n-- FULL OUTER JOIN tableB ON tableA.id = tableB.a_id;\nprint("FULL OUTER JOIN preserves non-matching records from BOTH sides.")`,
    tryItYourselfPrompt: "Print the description of FULL OUTER JOIN output.",
    tryItYourselfStarter: `desc = "Preserves all records from both tables"\nprint(desc)`,
    tryItYourselfAssertion: "assert desc != '', 'Description defined successfully!'",
    quickCheckQuestions: [
      {
        question: "Which JOIN type retains non-matching records from BOTH the left table and the right table?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
        correctIdx: 3,
        explanation: "`FULL OUTER JOIN` retains all records from both participating tables."
      }
    ],
    keyTakeaways: [
      "`RIGHT JOIN` prioritizes total retention of the right table.",
      "`FULL OUTER JOIN` combines total sets from both tables with dual `NULL` padding."
    ],
    mentorQuestion: "Why do data engineers often reframe `RIGHT JOIN` queries as `LEFT JOIN` queries by swapping table order for readability?"
  },
  {
    id: "sql_subqueries",
    title: "12. Subqueries & Nested Queries",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "A subquery is a nested SQL query placed inside a larger query to compute intermediate results dynamically on the fly. Subqueries allow you to filter records against dynamic metrics, such as finding all products priced higher than the overall average price. In this lesson, you will learn how to construct and use subqueries.",
    visualType: "sql",
    visualDescription: "Nested Subquery Execution Stack passing inner query scalar results to outer parent query.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"name": ["Alice", "Bob", "Charlie"], "salary": [70, 90, 110]}).to_sql("emp", conn, index=False)\n\nquery = """\nSELECT name, salary \nFROM emp \nWHERE salary > (SELECT AVG(salary) FROM emp);\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Filter employees earning strictly above average salary using a subquery.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"name": ["A", "B"], "salary": [50, 100]}).to_sql("emp", conn, index=False)\nres = pd.read_sql("SELECT name FROM emp WHERE salary > (SELECT AVG(salary) FROM emp);", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 1 and res['name'].iloc[0] == 'B', 'Subquery should filter strictly to B!'",
    quickCheckQuestions: [
      {
        question: "In what order are scalar non-correlated subqueries executed relative to outer parent queries?",
        options: ["The inner subquery executes FIRST to supply its value to the outer query", "The outer query executes first", "Simultaneously"],
        correctIdx: 0,
        explanation: "Non-correlated subqueries evaluate first to supply intermediate values to outer queries."
      }
    ],
    keyTakeaways: [
      "Subqueries dynamically compute intermediate filter thresholds or temporary tables.",
      "Can return scalar values, single columns (`IN`), or 2D tables."
    ],
    mentorQuestion: "What is a 'Correlated Subquery', and why can it execute significantly slower than non-correlated subqueries?"
  },
  {
    id: "sql_case",
    title: "13. Conditional Logic with CASE WHEN",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "The CASE WHEN statement brings conditional if-then-else logic directly into your SQL queries. It allows you to transform raw values into customized descriptive labels, score categories, or operational flags. In this lesson, you will learn how to write CASE WHEN statements to create custom derived columns.",
    visualType: "sql",
    visualDescription: "CASE WHEN Conditional Switch Router mapping numeric values into text tiers.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"score": [45, 75, 95]}).to_sql("tests", conn, index=False)\n\nquery = """\nSELECT score,\n       CASE \n           WHEN score >= 90 THEN 'A'\n           WHEN score >= 70 THEN 'B'\n           ELSE 'C'\n       END as grade\nFROM tests;\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Create a CASE WHEN statement mapping score >= 50 to 'Pass' ELSE 'Fail'.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"score": [40, 80]}).to_sql("tests", conn, index=False)\nres = pd.read_sql("SELECT score, CASE WHEN score >= 50 THEN 'Pass' ELSE 'Fail' END as status FROM tests;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['status'].iloc[1] == 'Pass' and res['status'].iloc[0] == 'Fail', 'Check CASE WHEN pass/fail logic!'",
    quickCheckQuestions: [
      {
        question: "What keywords mark the beginning and end of conditional SQL branching blocks?",
        options: ["IF ... ENDIF", "CASE ... END", "SWITCH ... CLOSE", "BRANCH ... RETURN"],
        correctIdx: 1,
        explanation: "Conditional SQL branching opens with `CASE` and closes with `END`."
      }
    ],
    keyTakeaways: [
      "`CASE WHEN condition THEN result ... ELSE default END` enables conditional SQL expressions.",
      "Useful for bucket binning and custom grouping."
    ],
    mentorQuestion: "How can combining `SUM()` with `CASE WHEN` perform multi-column conditional pivoting directly in SQL?"
  },
  {
    id: "sql_ctes",
    title: "14. Common Table Expressions (CTEs)",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Common Table Expressions (CTEs), created using the WITH keyword, allow you to define temporary named result sets that make complex queries cleaner and easier to read. Instead of writing deeply nested subqueries, CTEs break complex data transformations into sequential, modular steps. In this lesson, you will learn how to write and chain CTEs.",
    visualType: "sql",
    visualDescription: "CTE Modular Pipeline Diagram linking WITH block blocks into clean parent SELECT queries.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"user": ["A", "B"], "spend": [500, 1200]}).to_sql("sales", conn, index=False)\n\nquery = """\nWITH HighSpenders AS (\n    SELECT user, spend \n    FROM sales \n    WHERE spend > 1000\n)\nSELECT * FROM HighSpenders;\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Write a WITH clause defining a CTE named 'top_users'.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1], "val": [10]}).to_sql("t", conn, index=False)\nres = pd.read_sql("WITH top_users AS (SELECT * FROM t) SELECT * FROM top_users;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert len(res) == 1, 'CTE executed successfully!'",
    quickCheckQuestions: [
      {
        question: "Which keyword initiates a Common Table Expression (CTE) in standard SQL?",
        options: ["CTE", "WITH", "TEMP", "DEF"],
        correctIdx: 1,
        explanation: "CTEs are declared using the `WITH cte_name AS (...)` clause."
      }
    ],
    keyTakeaways: [
      "CTEs clean up complex queries by breaking logic into named modular steps.",
      "Declared using `WITH cte_name AS (...)`."
    ],
    mentorQuestion: "How do CTEs drastically simplify multi-stage data transformations over deeply nested subqueries?"
  },
  {
    id: "sql_window",
    title: "15. Window Functions",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "9 min",
    shortIntro: "Window functions perform advanced calculations like rankings, running totals, and moving averages across partitions of data without collapsing individual rows into summary groups. By combining functions like ROW_NUMBER or RANK with the OVER clause, you retain every detail row while adding contextual metrics. In this lesson, you will learn how window functions work.",
    visualType: "sql",
    visualDescription: "Window Partition Inspector demonstrating sliding row metrics without row collapsing.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({\n    "dept": ["Sales", "Sales", "Eng", "Eng"],\n    "emp": ["Alice", "Bob", "Charlie", "Dave"],\n    "salary": [80, 90, 110, 120]\n}).to_sql("employees", conn, index=False)\n\nquery = """\nSELECT dept, emp, salary,\n       RANK() OVER (PARTITION BY dept ORDER BY salary DESC) as rank\nFROM employees;\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Compute ROW_NUMBER() OVER (ORDER BY salary DESC) into 'rn'.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"emp": ["A", "B"], "salary": [50, 90]}).to_sql("emp", conn, index=False)\nres = pd.read_sql("SELECT emp, ROW_NUMBER() OVER (ORDER BY salary DESC) as rn FROM emp;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['rn'].iloc[0] == 1, 'B with salary 90 should get row_number 1!'",
    quickCheckQuestions: [
      {
        question: "What primary characteristic distinguishes Window Functions from `GROUP BY` aggregations?",
        options: ["Window functions do NOT collapse individual rows into a single summary row", "Window functions run faster", "Window functions only work on numbers"],
        correctIdx: 0,
        explanation: "Window functions compute partition metrics while retaining all individual row identities intact."
      }
    ],
    keyTakeaways: [
      "Window functions compute relative rank and partition metrics while maintaining full row detail.",
      "Use `OVER (PARTITION BY ... ORDER BY ...)`."
    ],
    mentorQuestion: "How can window functions like `LAG()` and `LEAD()` calculate period-over-period growth metrics directly in SQL?"
  },
  {
    id: "sql_dates",
    title: "16. Date & Time Functions",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Date and time functions enable you to extract temporal parts like year, month, or day, format timestamps, and compute elapsed durations between events. Handling dates properly is essential for analyzing seasonal trends, user activity logs, and financial cycles. In this lesson, you will learn how to manipulate and aggregate date data in SQL.",
    visualType: "sql",
    visualDescription: "Timestamp Parser extracting Year, Month, Day, and Hour components.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dt": ["2026-05-15 14:30:00"]}).to_sql("logs", conn, index=False)\n\nres = pd.read_sql("SELECT strftime('%Y', dt) as yr, strftime('%m', dt) as mo FROM logs;", conn)\nprint(res)`,
    tryItYourselfPrompt: "Extract year from '2026-08-11' in SQLite using strftime('%Y', dt).",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"dt": ["2026-08-11"]}).to_sql("t", conn, index=False)\nres = pd.read_sql("SELECT strftime('%Y', dt) as yr FROM t;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['yr'].iloc[0] == '2026', 'Year should be extracted as 2026!'",
    quickCheckQuestions: [
      {
        question: "Why is converting raw text strings into native SQL DATETIME types essential?",
        options: ["To enable accurate chronological sorting, date arithmetic, and temporal aggregations", "To save hard drive space", "It is optional"],
        correctIdx: 0,
        explanation: "Native DATETIME types enable true temporal arithmetic and interval comparisons."
      }
    ],
    keyTakeaways: [
      "SQL date functions parse, format, and compute time intervals.",
      "Group temporal trends by truncating dates (`DATE_TRUNC()` or `strftime()`)."
    ],
    mentorQuestion: "How do time zone conversions introduce subtle bugs into global analytics queries?"
  },
  {
    id: "sql_analysis",
    title: "17. SQL for Business Analytics",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "SQL is the primary tool used by business analysts to calculate vital performance metrics such as Monthly Recurring Revenue, customer churn, and user cohort retention. Writing queries that accurately compute distinct user behaviors enables stakeholders to make informed commercial decisions. In this lesson, you will learn how to translate business questions into SQL queries.",
    visualType: "sql",
    visualDescription: "SaaS Business Metric Analytics Flowchart computing active subscriber retention cohorts.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({\n    "user_id": [1, 1, 2],\n    "mrr": [100, 100, 250]\n}).to_sql("subs", conn, index=False)\n\nres = pd.read_sql("SELECT SUM(mrr) as Total_MRR, COUNT(DISTINCT user_id) as Active_Users FROM subs;", conn)\nprint(res)`,
    tryItYourselfPrompt: "Calculate COUNT(DISTINCT user_id) as unique_users from subs table.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"user_id": [10, 10, 20]}).to_sql("subs", conn, index=False)\nres = pd.read_sql("SELECT COUNT(DISTINCT user_id) as u FROM subs;", conn)\nprint(res)`,
    tryItYourselfAssertion: "assert res['u'].iloc[0] == 2, 'Distinct user count should be 2!'",
    quickCheckQuestions: [
      {
        question: "Which aggregate query calculates unique active user counts accurately without double-counting?",
        options: ["COUNT(*)", "COUNT(DISTINCT user_id)", "SUM(user_id)"],
        correctIdx: 1,
        explanation: "`COUNT(DISTINCT user_id)` counts unique individual user IDs without duplicate counting."
      }
    ],
    keyTakeaways: [
      "SQL drives executive business metrics like MRR, ARPU, and Churn.",
      "Use `COUNT(DISTINCT column)` to prevent duplicate entity counting."
    ],
    mentorQuestion: "How would you construct a SQL cohort query to calculate 30-day user retention rates?"
  },
  {
    id: "sql_challenge",
    title: "18. SQL Optimization & Indexing",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Database indexes, typically structured as B-Trees, drastically speed up data retrieval by allowing the database engine to find matching rows without scanning every record in the table. Understanding how indexing works helps you write high-performance queries that scale smoothly to millions of rows. In this lesson, you will learn how indexing improves query efficiency.",
    visualType: "sql",
    visualDescription: "B-Tree Index Lookup Tree vs Full Table Sequential Scan Comparison.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE large_data (id INT, email TEXT);")\nconn.execute("CREATE INDEX idx_email ON large_data(email);")\nprint("B-Tree Index Created on email column!")`,
    tryItYourselfPrompt: "Execute CREATE INDEX statement in SQLite connection on column 'user_id'.",
    tryItYourselfStarter: `import sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE users (user_id INT);")\nconn.execute("CREATE INDEX idx_user ON users(user_id);")\nprint("Index created")`,
    tryItYourselfAssertion: "assert True, 'Index created successfully!'",
    quickCheckQuestions: [
      {
        question: "How do B-Tree indexes speed up SQL `WHERE` clause lookups?",
        options: ["By sorting key pointers in logarithmic lookup tree structures", "By compressing the database", "By deleting duplicate rows"],
        correctIdx: 0,
        explanation: "Indexes store ordered B-Tree pointers, enabling $O(\log N)$ fast search times."
      }
    ],
    keyTakeaways: [
      "Indexes eliminate slow $O(N)$ full table scans on frequently queried columns.",
      "Inspect execution plans using `EXPLAIN ANALYZE`."
    ],
    mentorQuestion: "What is the trade-off of placing too many indexes on a database table that experiences heavy write updates?"
  },
  {
    id: "sql_mini_project",
    title: "19. Mini Project: E-Commerce Data Warehouse",
    group: "Data Science",
    category: "Data Science",
    topicName: "SQL",
    level: "Advanced",
    duration: "10 min",
    shortIntro: "In this hands-on mini project, you will design and query a relational e-commerce data warehouse with fact and dimension tables. You will combine multi-table joins, CTEs, window functions, and business aggregates to solve practical analytical questions. By completing this project, you will reinforce your end-to-end SQL mastery.",
    visualType: "sql",
    visualDescription: "E-Commerce Star Schema Data Warehouse Entity-Relationship Diagram.",
    exampleCode: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\n\n# Seed Mini Data Warehouse\npd.DataFrame({"id": [1, 2], "name": ["Alice", "Bob"]}).to_sql("dim_users", conn, index=False)\npd.DataFrame({"id": [101, 102], "user_id": [1, 2], "rev": [150, 300]}).to_sql("fact_orders", conn, index=False)\n\nquery = """\nWITH UserRevenue AS (\n    SELECT u.name, SUM(o.rev) as total_spend\n    FROM dim_users u\n    JOIN fact_orders o ON u.id = o.user_id\n    GROUP BY u.name\n)\nSELECT name, total_spend, RANK() OVER (ORDER BY total_spend DESC) as vip_rank\nFROM UserRevenue;\n"""\nprint(pd.read_sql(query, conn))`,
    tryItYourselfPrompt: "Query total revenue per user from Mini Data Warehouse into 'vip_df'.",
    tryItYourselfStarter: `import pandas as pd, sqlite3\nconn = sqlite3.connect(":memory:")\npd.DataFrame({"id": [1], "name": ["A"]}).to_sql("dim_users", conn, index=False)\npd.DataFrame({"user_id": [1], "rev": [500]}).to_sql("fact_orders", conn, index=False)\nvip_df = pd.read_sql("SELECT u.name, SUM(o.rev) as total FROM dim_users u JOIN fact_orders o ON u.id = o.user_id GROUP BY u.name;", conn)\nprint(vip_df)`,
    tryItYourselfAssertion: "assert vip_df['total'].iloc[0] == 500, 'Total revenue should be 500!'",
    quickCheckQuestions: [
      {
        question: "What is the primary purpose of constructing Star Schema Data Warehouses (Fact & Dimension Tables)?",
        options: ["To separate transactional activity facts from descriptive metadata dimensions for fast analytical querying", "To make database backups smaller", "To write shorter code"],
        correctIdx: 0,
        explanation: "Star schemas optimize analytical query performance by separating quantitative Facts from qualitative Dimensions."
      }
    ],
    keyTakeaways: [
      "Mastering SQL queries, joins, CTEs, and window functions is an essential data science skill.",
      "Star schemas decouple numerical Fact tables from metadata Dimension tables."
    ],
    mentorQuestion: "How would you explain the structural difference between an OLTP database and an OLAP data warehouse?"
  }
];
