import { Lesson } from "../types/lessonTypes";

export const pythonLessons: Lesson[] = [
  {
    id: "py_intro",
    title: "1. Python Introduction",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Python is a beginner-friendly programming language widely used across data science and machine learning. Its clean, English-like syntax allows you to focus on discovering insights rather than worrying about complex computer commands. In this lesson, you will run your first Python code, understand how programs execute instructions, and print outputs to your screen.",
    visualType: "variables",
    visualDescription: "Diagram showing Python Interpreter converting code into bytecode and executing line-by-line.",
    exampleCode: `# Welcome to Data Stride Python Fundamentals\nprint("Hello, Data Science!")\n\n# Basic arithmetic and output\nx = 10\ny = 5\nprint("Sum of x and y is:", x + y)`,
    tryItYourselfPrompt: "Print the phrase 'Analyzing data with Python' using the print() function.",
    tryItYourselfStarter: `# Write your print statement below\nprint("Analyzing data with Python")`,
    tryItYourselfAssertion: "assert 'Analyzing data with Python' in output_text, 'Make sure you printed Analyzing data with Python!'",
    quickCheckQuestions: [
      {
        question: "Why is Python preferred for Data Science?",
        options: ["It requires manual memory management", "It has simple syntax and rich libraries like Pandas and NumPy", "It compiles directly to assembly code", "It can only run on web browsers"],
        correctIdx: 1,
        explanation: "Python's intuitive syntax combined with scientific libraries makes it the leading tool for data analysis."
      },
      {
        question: "How are single-line comments created in Python?",
        options: ["// comment", "<!-- comment -->", "# comment", "/* comment */"],
        correctIdx: 2,
        explanation: "The `#` hash character starts a single-line comment in Python."
      }
    ],
    keyTakeaways: [
      "Python is an interpreted, dynamically typed language.",
      "The `print()` function outputs results to the terminal/console.",
      "Comments (`#`) explain code logic and are ignored during execution.",
      "Python relies on clean indentation rather than curly braces."
    ],
    mentorQuestion: "What do you think happens behind the scenes when Python executes `print(5 + 3)` versus `print('5' + '3')`?"
  },
  {
    id: "py_variables_datatypes",
    title: "2. Variables & Data Types",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Variables are named memory boxes used to store data values such as customer ages, sales totals, and product titles. Python automatically recognizes whether your data is a whole number, decimal, text, or a true/false flag. In this lesson, you will learn how to create variables, check their data types, and convert values safely from one type to another.",
    visualType: "datatypes",
    visualDescription: "Interactive Memory Address diagram showing variable names pointing to int, float, str, and bool objects in memory.",
    exampleCode: `# Variable assignment and type inspection\nage = 25              # int\nscore = 98.5          # float\nname = "Data Analyst" # string\nis_active = True      # bool\n\nprint(type(age), type(score), type(name), type(is_active))`,
    tryItYourselfPrompt: "Create a variable named 'dataset_rows' set to 1500 and convert it to float, storing the result in 'rows_float'.",
    tryItYourselfStarter: `dataset_rows = 1500\n# Convert to float\nrows_float = float(dataset_rows)\nprint(rows_float, type(rows_float))`,
    tryItYourselfAssertion: "assert isinstance(rows_float, float) and rows_float == 1500.0, 'Convert dataset_rows to float correctly!'",
    quickCheckQuestions: [
      {
        question: "Which of the following is a valid Python variable name?",
        options: ["2nd_variable", "user-age", "user_score_2026", "class!"],
        correctIdx: 2,
        explanation: "Variable names can contain letters, numbers, and underscores, but cannot start with a number."
      },
      {
        question: "What function returns the data type of an object in Python?",
        options: ["typeof()", "type()", "datatype()", "check_type()"],
        correctIdx: 1,
        explanation: "`type()` returns the exact class/data type of any variable or value."
      }
    ],
    keyTakeaways: [
      "Variables act as named references pointing to memory locations.",
      "Primitive types include `int`, `float`, `str`, and `bool`.",
      "Use explicit type conversion functions (`int()`, `float()`, `str()`) to cast types safely."
    ],
    mentorQuestion: "If you add an integer `10` and float `5.0`, why does Python automatically cast the result to a float?"
  },
  {
    id: "py_operators",
    title: "3. Operators",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Operators are special symbols used to perform calculations and comparisons on your data. In data science, you will frequently use them to calculate percentages, check if metrics exceed targets, and combine multiple logical conditions. In this lesson, you will master arithmetic operators, remainder calculations, and comparison checks to evaluate data accurately.",
    visualType: "operators",
    visualDescription: "Visual calculation machine demonstrating modulo remainder and floor division.",
    exampleCode: `a = 17\nb = 5\n\nprint("Division:", a / b)        # 3.4\nprint("Floor Division:", a // b) # 3\nprint("Modulo (Remainder):", a % b) # 2\nprint("Exponent:", 2 ** 4)       # 16`,
    tryItYourselfPrompt: "Calculate the remainder of 45 divided by 7 using the modulo operator `%` and store it in 'remainder'.",
    tryItYourselfStarter: `remainder = 45 % 7\nprint("Remainder:", remainder)`,
    tryItYourselfAssertion: "assert remainder == 3, '45 % 7 should equal 3!'",
    quickCheckQuestions: [
      {
        question: "Which operator performs exponentiation (power calculation) in Python?",
        options: ["^", "**", "//", "pow"],
        correctIdx: 1,
        explanation: "`**` raises the left operand to the power of the right operand (e.g. `2 ** 3 = 8`)."
      }
    ],
    keyTakeaways: [
      "`//` truncates decimals and performs floor division.",
      "`%` yields the remainder after division.",
      "Membership operators (`in`, `not in`) test whether a element exists in a sequence."
    ],
    mentorQuestion: "How can the modulo operator `% 2` be used to check if a metric value is even or odd?"
  },
  {
    id: "py_conditionals",
    title: "4. Conditional Statements",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Conditional statements allow your programs to make decisions and take different actions based on specific data conditions. For example, you can flag transactions as high-risk or categorize customers into loyalty tiers based on their spending. In this lesson, you will learn how to use if, elif, and else statements to build decision-making logic in your code.",
    visualType: "loops",
    visualDescription: "Decision Tree flowchart showing conditional branching based on metric threshold evaluation.",
    exampleCode: `data_score = 85\n\nif data_score >= 90:\n    grade = "A"\nelif data_score >= 80:\n    grade = "B"\nelse:\n    grade = "C"\n\nprint(f"Score {data_score} receives Grade {grade}")`,
    tryItYourselfPrompt: "Write an if/else block that sets 'status = Pass' if score is 60 or above, otherwise 'Fail'. Store score = 75.",
    tryItYourselfStarter: `score = 75\nif score >= 60:\n    status = "Pass"\nelse:\n    status = "Fail"\nprint(status)`,
    tryItYourselfAssertion: "assert status == 'Pass', 'Score of 75 should result in Pass!'",
    quickCheckQuestions: [
      {
        question: "Which keyword introduces an alternative condition if the preceding `if` condition evaluated to `False`?",
        options: ["else if", "elif", "then", "otherwise"],
        correctIdx: 1,
        explanation: "Python uses `elif` (short for else if)."
      }
    ],
    keyTakeaways: [
      "Conditionals evaluate expressions to `True` or `False`.",
      "Indentation defines the code block inside each conditional branch.",
      "Combine conditions using `and`, `or`, and `not`."
    ],
    mentorQuestion: "In a machine learning fraud detection system, how would nested conditionals handle high-risk vs low-risk transaction flags?"
  },
  {
    id: "py_loops",
    title: "5. Loops",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "7 min",
    shortIntro: "Loops automate repetitive tasks so you can process thousands of data points without writing duplicate code. Instead of manually inspecting every row in a table, loops let Python automatically repeat actions across sequences of numbers or records. In this lesson, you will learn how to use for and while loops to iterate through data efficiently.",
    visualType: "loops",
    visualDescription: "Iteration Stepper showing loop counter incrementing through range items.",
    exampleCode: `# Calculate total sum of numbers 1 to 5\ntotal = 0\nfor num in range(1, 6):\n    total += num\nprint("Total sum:", total)`,
    tryItYourselfPrompt: "Calculate the sum of even numbers from 2 to 10 inclusive using a loop, saving the result in 'even_sum'.",
    tryItYourselfStarter: `even_sum = 0\nfor n in range(2, 11, 2):\n    even_sum += n\nprint("Even sum:", even_sum)`,
    tryItYourselfAssertion: "assert even_sum == 30, 'Sum of 2+4+6+8+10 should equal 30!'",
    quickCheckQuestions: [
      {
        question: "What numbers are generated by `range(1, 5)`?",
        options: ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4"],
        correctIdx: 1,
        explanation: "`range(start, stop)` excludes the stop boundary."
      }
    ],
    keyTakeaways: [
      "`for` loops are ideal for known sequences; `while` loops run until a condition changes.",
      "`break` terminates a loop immediately; `continue` skips to the next iteration."
    ],
    mentorQuestion: "Why can an unconstrained `while` loop create an infinite execution loop, and how can safety counters prevent it?"
  },
  {
    id: "py_strings",
    title: "6. Strings",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Strings represent text data such as email addresses, product reviews, and customer feedback in your datasets. Real-world text data often arrives messy with extra spaces, inconsistent capitalization, or unwanted characters that require cleaning. In this lesson, you will learn how to clean, split, format, and slice text strings using practical Python methods.",
    visualType: "strings",
    visualDescription: "String Indexing diagram showing positive (0 to N-1) and negative (-N to -1) index positions.",
    exampleCode: `raw_text = "  Data Science Analytics  "\nclean_text = raw_text.strip().upper()\nwords = clean_text.split()\n\nprint("Cleaned:", clean_text)\nprint("Words List:", words)`,
    tryItYourselfPrompt: "Clean the string '  python for data science  ' by stripping extra whitespace and making it uppercase, storing in 'formatted_str'.",
    tryItYourselfStarter: `raw_input = "  python for data science  "\nformatted_str = raw_input.strip().upper()\nprint(formatted_str)`,
    tryItYourselfAssertion: "assert formatted_str == 'PYTHON FOR DATA SCIENCE', 'Make sure whitespace is removed and text is uppercase!'",
    quickCheckQuestions: [
      {
        question: "How do you access the last character of a string `s` in Python?",
        options: ["s[last]", "s[-1]", "s[end]", "s[length]"],
        correctIdx: 1,
        explanation: "Negative indexing `-1` targets the last character of a string or sequence."
      }
    ],
    keyTakeaways: [
      "Strings are immutable sequences of characters.",
      "Use `.strip()` to remove leading and trailing whitespace.",
      "f-strings (`f\"{var}\"`) provide readable string interpolation."
    ],
    mentorQuestion: "Why is string cleaning (stripping, casing, splitting) essential before performing Natural Language Processing or text analysis?"
  },
  {
    id: "py_collections",
    title: "7. Lists, Tuples, Sets & Dictionaries",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "8 min",
    shortIntro: "Collections are data structures that allow you to group multiple data points together into organized containers. You will use lists for ordered records, tuples for fixed settings, sets for unique values, and dictionaries for key-value lookups like user profiles. In this lesson, you will learn how to choose and use the right collection for any data analysis task.",
    visualType: "lists",
    visualDescription: "Data Structures Matrix comparing List, Tuple, Set, and Dictionary storage structures.",
    exampleCode: `# Collections overview\nmetrics = ["accuracy", "precision", "recall"] # List\npoint = (10.5, 42.0)                          # Tuple\nunique_ids = {101, 102, 103}                   # Set\nmodel_params = {"learning_rate": 0.01, "epochs": 50} # Dict\n\nmetrics.append("f1_score")\nprint("Updated Metrics:", metrics)\nprint("Learning Rate:", model_params["learning_rate"])`,
    tryItYourselfPrompt: "Create a dictionary named 'student' with keys 'name': 'Alice' and 'mark': 92. Increase mark to 95.",
    tryItYourselfStarter: `student = {"name": "Alice", "mark": 92}\nstudent["mark"] = 95\nprint(student)`,
    tryItYourselfAssertion: "assert student['mark'] == 95 and student['name'] == 'Alice', 'Check student dictionary update!'",
    quickCheckQuestions: [
      {
        question: "Which data structure is immutable (cannot be modified after creation)?",
        options: ["List", "Dictionary", "Tuple", "Set"],
        correctIdx: 2,
        explanation: "Tuples `()` cannot be altered once created."
      }
    ],
    keyTakeaways: [
      "Lists `[]` store ordered, modifiable sequences.",
      "Dictionaries `{key: value}` provide fast key-based data lookup.",
      "Sets `{}` automatically eliminate duplicate entries."
    ],
    mentorQuestion: "When storing fixed coordinate locations or database connection parameters, why would a Tuple be safer than a List?"
  },
  {
    id: "py_functions",
    title: "8. Functions",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Beginner",
    duration: "7 min",
    shortIntro: "Functions are reusable blocks of code designed to perform a specific task whenever called. Instead of rewriting the same calculation across your project, functions let you package logic cleanly with input parameters and return values. In this lesson, you will learn how to define custom functions, pass arguments, and return computed results.",
    visualType: "functions",
    visualDescription: "Function Black Box diagram showing Input Arguments -> Logic Processing -> Return Value Output.",
    exampleCode: `def calculate_metric_mean(scores):\n    if not scores:\n        return 0.0\n    return sum(scores) / len(scores)\n\nmarks = [88, 92, 79, 95]\naverage_mark = calculate_metric_mean(marks)\nprint(f"Average Student Mark: {average_mark:.2f}")`,
    tryItYourselfPrompt: "Define a function 'square_val(x)' that returns x squared. Call it with x=6 and store in 'res'.",
    tryItYourselfStarter: `def square_val(x):\n    return x ** 2\n\nres = square_val(6)\nprint("Square of 6:", res)`,
    tryItYourselfAssertion: "assert res == 36, 'square_val(6) should return 36!'",
    quickCheckQuestions: [
      {
        question: "Which keyword exits a function and passes a result back to the caller?",
        options: ["output", "return", "pass", "yield"],
        correctIdx: 1,
        explanation: "The `return` keyword sends the output value back to the function call site."
      }
    ],
    keyTakeaways: [
      "Functions promote code reuse and modular structure.",
      "Default arguments allow functions to run with optional parameters.",
      "Functions encapsulate logic, keeping code clean and readable."
    ],
    mentorQuestion: "What is the difference between printing a result inside a function versus returning the value using `return`?"
  },
  {
    id: "py_comprehensions",
    title: "9. List Comprehension",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "List comprehension is a concise and elegant Python technique for transforming and filtering lists in a single line of code. Data scientists frequently use it to clean lists of values, convert units, or extract specific items without writing bulky multi-line loops. In this lesson, you will learn the syntax and logic behind building fast, readable list comprehensions.",
    visualType: "lists",
    visualDescription: "Pipeline diagram mapping raw list elements through filter conditions and transformation functions into a clean output list.",
    exampleCode: `raw_marks = [45, 82, 91, 38, 74, 99]\n# Filter passing marks (>= 60) and scale by 1.05\nboosted_pass = [round(mark * 1.05, 1) for mark in raw_marks if mark >= 60]\nprint("Boosted Passing Marks:", boosted_pass)`,
    tryItYourselfPrompt: "Use list comprehension to filter even numbers from numbers = [1, 2, 3, 4, 5, 6, 7, 8] into 'evens'.",
    tryItYourselfStarter: `numbers = [1, 2, 3, 4, 5, 6, 7, 8]\nevens = [num for num in numbers if num % 2 == 0]\nprint("Evens:", evens)`,
    tryItYourselfAssertion: "assert evens == [2, 4, 6, 8], 'evens should contain [2, 4, 6, 8]!'",
    quickCheckQuestions: [
      {
        question: "What is the primary advantage of list comprehension in Python?",
        options: ["It executes without memory allocation", "It provides a concise, readable one-liner for data transformation", "It replaces the need for functions entirely"],
        correctIdx: 1,
        explanation: "List comprehensions replace multi-line for-loops with concise, expressive transformations."
      }
    ],
    keyTakeaways: [
      "List comprehensions combine looping, filtering, and transformation into one line.",
      "Syntax: `[expression for item in iterable if condition]`.",
      "Increases readability for clean data filtering tasks."
    ],
    mentorQuestion: "How does list comprehension compare in speed and clarity to traditional `for` loops when processing thousands of records?"
  },
  {
    id: "py_files_exceptions",
    title: "10. Exception & File Handling",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "File handling allows your code to read external files and save analysis outputs, while exception handling keeps programs from crashing when unexpected errors occur. In production data pipelines, safeguarding against missing files or invalid inputs is essential for reliability. In this lesson, you will learn how to safely open files and handle runtime errors with try and except blocks.",
    visualType: "file_handling",
    visualDescription: "Try/Except execution catch block preventing unhandled system crashes.",
    exampleCode: `# Exception and File handling demonstration\ntry:\n    with open("sample_log.txt", "w") as file:\n        file.write("Log Entry: Pipeline initialized successfully\\n")\n    print("File written successfully.")\nexcept IOError as e:\n    print(f"File Error caught: {e}")`,
    tryItYourselfPrompt: "Write a try/except block that catches ZeroDivisionError when dividing 10 by 0 and sets 'error_flag = True'.",
    tryItYourselfStarter: `error_flag = False\ntry:\n    res = 10 / 0\nexcept ZeroDivisionError:\n    error_flag = True\nprint("Error flag status:", error_flag)`,
    tryItYourselfAssertion: "assert error_flag is True, 'ZeroDivisionError must be caught setting error_flag to True!'",
    quickCheckQuestions: [
      {
        question: "Why is using the `with` statement recommended for opening files?",
        options: ["It automatically encrypts the file", "It guarantees the file is properly closed after execution even if errors occur", "It speeds up disk speed tenfold"],
        correctIdx: 1,
        explanation: "`with` acts as a context manager that ensures files are properly closed."
      }
    ],
    keyTakeaways: [
      "`try`/`except` blocks handle runtime errors gracefully.",
      "`with open('filename') as file:` handles file handles automatically without resource leaks.",
      "Robust exception handling is essential for reliable data engineering pipelines."
    ],
    mentorQuestion: "What unhandled errors might crash an automated daily data ingestion pipeline if file exception handling is missing?"
  },
  {
    id: "py_for_ds",
    title: "11. Python for Data Science",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Python provides built-in analytical functions like sum, min, max, and len that enable instant calculations on raw data. These tools form the essential stepping stone before learning dedicated data science libraries like NumPy and Pandas. In this lesson, you will practice calculating descriptive summaries and managing datasets using native Python features.",
    visualType: "lists",
    visualDescription: "Data Science aggregation pipeline summarizing raw list metrics into summary statistics.",
    exampleCode: `marks = [78, 85, 92, 64, 89, 95, 71]\n\ncount = len(marks)\nmean_val = sum(marks) / count\nmin_val = min(marks)\nmax_val = max(marks)\n\nprint(f"Count: {count} | Mean: {mean_val:.2f} | Min: {min_val} | Max: {max_val}")`,
    tryItYourselfPrompt: "Compute the max mark from marks = [88, 94, 76, 91] and store in 'top_mark'.",
    tryItYourselfStarter: `marks = [88, 94, 76, 91]\ntop_mark = max(marks)\nprint("Top mark:", top_mark)`,
    tryItYourselfAssertion: "assert top_mark == 94, 'top_mark should be 94!'",
    quickCheckQuestions: [
      {
        question: "Which built-in Python function returns the total number of items in a sequence?",
        options: ["size()", "count()", "len()", "length()"],
        correctIdx: 2,
        explanation: "`len()` calculates length across strings, lists, tuples, and dictionaries."
      }
    ],
    keyTakeaways: [
      "Built-in functions allow immediate statistical aggregations on lists.",
      "Python data structures serve as foundational building blocks for NumPy arrays and Pandas DataFrames."
    ],
    mentorQuestion: "How do pure Python operations compare to specialized scientific libraries when processing 1 million data points?"
  },
  {
    id: "py_challenge",
    title: "12. Python Mini Challenge: Student Marks",
    group: "Python",
    category: "Python",
    topicName: "Python Fundamentals",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Put your Python programming knowledge into practice with a realistic student marks analysis challenge. You will combine data collections, conditional filtering, and summary statistics to evaluate academic performance. In this mini challenge, you will write a complete script that computes averages, identifies top students, and counts passing scores.",
    visualType: "variables",
    visualDescription: "Mini Challenge Dashboard displaying Student Score Analytics summary.",
    exampleCode: `marks_data = {"Alice": 85, "Bob": 58, "Charlie": 92, "David": 74, "Eva": 49}\n\npassing = [name for name, score in marks_data.items() if score >= 60]\navg_score = sum(marks_data.values()) / len(marks_data)\n\nprint("Passing Students:", passing)\nprint(f"Average Score: {avg_score:.1f}")`,
    tryItYourselfPrompt: "Given scores = [70, 85, 45, 90, 60], count passing scores (>= 60) into 'pass_count' and compute average into 'avg_score'.",
    tryItYourselfStarter: `scores = [70, 85, 45, 90, 60]\npass_count = len([s for s in scores if s >= 60])\navg_score = sum(scores) / len(scores)\nprint("Pass count:", pass_count, "Avg:", avg_score)`,
    tryItYourselfAssertion: "assert pass_count == 4 and avg_score == 70.0, 'pass_count should be 4 and avg_score should be 70.0!'",
    quickCheckQuestions: [
      {
        question: "In the student marks analysis script, what dictionary method provides key-value tuple pairs during iteration?",
        options: [".keys()", ".values()", ".items()", ".pairs()"],
        correctIdx: 2,
        explanation: "`.items()` returns (key, value) pairs during dictionary iteration."
      }
    ],
    keyTakeaways: [
      "Combine dictionaries, list comprehension, and built-in aggregations to solve real analytical problems.",
      "Mini challenges solidify your practical Python data mastery."
    ],
    mentorQuestion: "How would you modify your marks analysis script to handle missing or corrupted test score entries?"
  }
];
