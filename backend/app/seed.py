import logging
from datetime import datetime
from backend.app.database import (
    get_users_collection,
    get_modules_collection,
    get_lessons_collection,
    get_learning_progress_collection,
    get_projects_collection,
    get_saved_code_collection
)
from backend.app.auth import hash_password

logger = logging.getLogger("learnpulse.seed")

MODULES_DATA = [
    {
        "moduleId": "python_basics",
        "title": "Python Basics",
        "description": "Master fundamental Python syntax, variables, data types, control flow, loops, and functions for data science.",
        "difficulty": "Beginner",
        "estimatedDuration": "2.5 hours",
        "order": 1,
        "prerequisites": [],
        "totalLessons": 8
    },
    {
        "moduleId": "numpy",
        "title": "NumPy Fundamentals",
        "description": "Learn fast n-dimensional array manipulation, vectorization, indexing, slicing, and mathematical broadcasting.",
        "difficulty": "Beginner",
        "estimatedDuration": "3 hours",
        "order": 2,
        "prerequisites": ["python_basics"],
        "totalLessons": 5
    },
    {
        "moduleId": "pandas",
        "title": "Pandas Data Wrangling",
        "description": "Explore DataFrames, Series, filtering, indexing, grouping, merging, and reshaping structured datasets.",
        "difficulty": "Intermediate",
        "estimatedDuration": "4 hours",
        "order": 3,
        "prerequisites": ["python_basics", "numpy"],
        "totalLessons": 5
    },
    {
        "moduleId": "statistics",
        "title": "Statistics & Probability",
        "description": "Understand mean, median, mode, variance, standard deviation, correlation, distributions, and hypothesis testing.",
        "difficulty": "Intermediate",
        "estimatedDuration": "3 hours",
        "order": 4,
        "prerequisites": ["python_basics"],
        "totalLessons": 5
    },
    {
        "moduleId": "data_cleaning",
        "title": "Data Cleaning & Preprocessing",
        "description": "Identify missing values, remove duplicates, detect outliers, transform data types, and scale features.",
        "difficulty": "Intermediate",
        "estimatedDuration": "2.5 hours",
        "order": 5,
        "prerequisites": ["pandas"],
        "totalLessons": 5
    },
    {
        "moduleId": "visualization",
        "title": "Data Visualization & EDA",
        "description": "Build compelling line charts, bar graphs, histograms, scatter plots, and box plots to uncover insights.",
        "difficulty": "Intermediate",
        "estimatedDuration": "3 hours",
        "order": 6,
        "prerequisites": ["pandas", "statistics"],
        "totalLessons": 5
    },
    {
        "moduleId": "machine_learning",
        "title": "Machine Learning Foundations",
        "description": "Introduction to supervised and unsupervised algorithms, train-test splits, linear regression, decision trees, and metrics.",
        "difficulty": "Advanced",
        "estimatedDuration": "5 hours",
        "order": 7,
        "prerequisites": ["python_basics", "numpy", "pandas", "statistics"],
        "totalLessons": 5
    }
]

LESSONS_DATA = [
    {
        "lessonId": "python_basics_l1",
        "moduleId": "python_basics",
        "lessonTitle": "Introduction to Python",
        "lessonNumber": 1,
        "lessonContent": "Python is a high-level, interpreted programming language widely used in data science, AI, and automation due to its clear readability and powerful library ecosystem.",
        "codeExamples": [
            {"title": "Hello World", "code": "print('Welcome to LearnPulse!')\nprint('Python is dynamic!')"}
        ],
        "codingChallenge": {
            "prompt": "Output the string 'I am learning Python Fundamentals' to the console.",
            "starterCode": "# Write your print statement here\n",
            "solutionAssertion": "pass"
        },
        "quizQuestions": [
            {
                "question": "Who created Python and when was it released?",
                "options": ["Dennis Ritchie in 1972", "Guido van Rossum in 1991", "Bjarne Stroustrup in 1985", "James Gosling in 1995"],
                "correctIdx": 1,
                "explanation": "Python was created by Guido van Rossum and released in 1991."
            },
            {
                "question": "What is the primary function used to output text in Python?",
                "options": ["console.log()", "system.out.println()", "print()", "printf()"],
                "correctIdx": 2,
                "explanation": "The print() function outputs text to standard output."
            }
        ],
        "estimatedDuration": "10 min",
        "xpReward": 30
    },
    {
        "lessonId": "python_basics_l2",
        "moduleId": "python_basics",
        "lessonTitle": "Variables and Assignment",
        "lessonNumber": 2,
        "lessonContent": "Variables are named references to values stored in memory. Assign values using '=' without needing explicit type declarations.",
        "codeExamples": [
            {"title": "Variables Demo", "code": "user_xp = 150\nlearner_name = 'Data Scientist'\nprint(f'{learner_name} has {user_xp} XP!')"}
        ],
        "codingChallenge": {
            "prompt": "Create a variable 'course_name' assigned 'Python Basics' and 'lesson_count' assigned 30.",
            "starterCode": "# Declare course_name and lesson_count\n",
            "solutionAssertion": "assert course_name == 'Python Basics' and lesson_count == 30"
        },
        "quizQuestions": [
            {
                "question": "Which of the following is a valid variable name in Python?",
                "options": ["1st_score", "user-score", "user_score", "class!"],
                "correctIdx": 2,
                "explanation": "Variable names in Python can contain underscores and letters, but cannot start with digits or include hyphens."
            }
        ],
        "estimatedDuration": "10 min",
        "xpReward": 30
    },
    {
        "lessonId": "numpy_l1",
        "moduleId": "numpy",
        "lessonTitle": "Introduction to NumPy & Arrays",
        "lessonNumber": 1,
        "lessonContent": "NumPy (Numerical Python) provides the ndarray object—a fast, memory-efficient multi-dimensional array designed for vector operations.",
        "codeExamples": [
            {"title": "NumPy Array Creation", "code": "import numpy as np\narr = np.array([1, 2, 3, 4, 5])\nprint(arr * 2)"}
        ],
        "codingChallenge": {
            "prompt": "Import numpy as np and create an array 'data' containing [10, 20, 30, 40].",
            "starterCode": "import numpy as np\n# Create array 'data'\n",
            "solutionAssertion": "assert np.array_equal(data, np.array([10, 20, 30, 40]))"
        },
        "quizQuestions": [
            {
                "question": "What is the core data structure provided by NumPy?",
                "options": ["DataFrame", "ndarray", "ArrayList", "Dictionary"],
                "correctIdx": 1,
                "explanation": "The ndarray (n-dimensional array) is NumPy's core object."
            }
        ],
        "estimatedDuration": "15 min",
        "xpReward": 40
    },
    {
        "lessonId": "pandas_l1",
        "moduleId": "pandas",
        "lessonTitle": "DataFrames & Series",
        "lessonNumber": 1,
        "lessonContent": "Pandas is built on top of NumPy to provide 2D tabular DataFrames and 1D Series data structures for intuitive data manipulation.",
        "codeExamples": [
            {"title": "DataFrame Creation", "code": "import pandas as pd\ndf = pd.DataFrame({'App': ['InstaPhoto', 'ChatConnect'], 'Rating': [4.5, 4.2]})\nprint(df.head())"}
        ],
        "codingChallenge": {
            "prompt": "Create a DataFrame 'df' with columns 'Age' containing [25, 30] and 'Income' containing [50000, 65000].",
            "starterCode": "import pandas as pd\n# Define df\n",
            "solutionAssertion": "assert 'Age' in df.columns and 'Income' in df.columns"
        },
        "quizQuestions": [
            {
                "question": "Which pandas object represents a 2D tabular dataset?",
                "options": ["Series", "DataFrame", "Panel", "Tensor"],
                "correctIdx": 1,
                "explanation": "A DataFrame represents a 2D table with rows and named columns."
            }
        ],
        "estimatedDuration": "15 min",
        "xpReward": 40
    }
]

async def seed_mongodb():
    logger.info("Initializing MongoDB collection seed data...")

    users_col = get_users_collection()
    modules_col = get_modules_collection()
    lessons_col = get_lessons_collection()
    projects_col = get_projects_collection()
    saved_code_col = get_saved_code_collection()
    progress_col = get_learning_progress_collection()

    mod_count = await modules_col.count_documents({})
    if mod_count == 0:
        logger.info("Seeding modules collection...")
        for m in MODULES_DATA:
            doc = {**m, "_id": m["moduleId"]}
            await modules_col.insert_one(doc)

    les_count = await lessons_col.count_documents({})
    if les_count == 0:
        logger.info("Seeding lessons collection...")
        for l in LESSONS_DATA:
            doc = {**l, "_id": l["lessonId"]}
            await lessons_col.insert_one(doc)

    demo_user = await users_col.find_one({"email": "learner@learnpulse.edu"})
    if not demo_user:
        logger.info("Seeding default user learner@learnpulse.edu...")
        now = datetime.utcnow().isoformat()
        demo_doc = {
            "_id": "demo-user",
            "id": "demo-user",
            "name": "Data Learner",
            "email": "learner@learnpulse.edu",
            "passwordHash": hash_password("password"),
            "profilePhoto": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
            "joinedDate": now,
            "lastLogin": now,
            "accountStatus": "active",
            "xp": 150,
            "streak": 3,
            "quizCompleted": True,
            "achievements": ["Pyodide Pioneer", "First Hypothesis", "Pandas Master"],
            "completedLessons": ["python_basics_l1", "python_basics_l2"],
            "completedModules": []
        }
        await users_col.insert_one(demo_doc)

    proj_count = await projects_col.count_documents({"userId": "demo-user"})
    if proj_count == 0:
        logger.info("Seeding sample project...")
        now = datetime.utcnow().isoformat()
        await projects_col.insert_one({
            "_id": "proj_demo_1",
            "id": "proj_demo_1",
            "userId": "demo-user",
            "projectTitle": "App Store Reviews Missing Value Cleanup",
            "datasetName": "App Ratings & Reviews",
            "projectDescription": "Performed comprehensive missing value check and duplicate row removal using pandas to prepare clean analytical observations.",
            "skillsUsed": ["Data Cleaning", "Pandas", "Missing Values"],
            "completionDate": now
        })

    code_count = await saved_code_col.count_documents({"userId": "demo-user"})
    if code_count == 0:
        logger.info("Seeding sample saved code file...")
        now = datetime.utcnow().isoformat()
        await saved_code_col.insert_one({
            "_id": "code_demo_1",
            "id": "code_demo_1",
            "userId": "demo-user",
            "filename": "eda_app_ratings.py",
            "pythonCode": "import pandas as pd\n\n# Load dataset and check summary\ndf = pd.DataFrame({'Rating': [4.5, None, 4.2], 'Reviews': [150, 80, 450]})\nprint('Null count:')\nprint(df.isnull().sum())\n",
            "createdAt": now,
            "updatedAt": now
        })

    prog_count = await progress_col.count_documents({"userId": "demo-user"})
    if prog_count == 0:
        logger.info("Seeding initial progress records...")
        now = datetime.utcnow().isoformat()
        for m in MODULES_DATA:
            m_id = m["moduleId"]
            comp = ["python_basics_l1", "python_basics_l2"] if m_id == "python_basics" else []
            pct = 25.0 if m_id == "python_basics" else 0.0
            await progress_col.insert_one({
                "_id": f"prog_demo_{m_id}",
                "userId": "demo-user",
                "moduleId": m_id,
                "completedLessons": comp,
                "currentLesson": f"{m_id}_l1",
                "completionPercentage": pct,
                "moduleStatus": "in_progress" if pct > 0 else "not_started",
                "lastStudied": now,
                "studyTime": 600 if pct > 0 else 0
            })

    logger.info("MongoDB seeding completed successfully.")
