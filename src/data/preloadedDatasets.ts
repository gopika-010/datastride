export interface PreloadedDatasetDef {
  id: string;
  name: string;
  module: "NumPy" | "Pandas" | "Data Cleaning" | "Statistics" | "Data Visualization" | "Machine Learning Basics" | "SQL" | "Data Analysis";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  rowsCount: number;
  colsCount: number;
  recommendedLessons: string[];
  suggestedConcept: string;
  suggestedOperation: string;
  csvText: string;
}

export const ALL_PRELOADED_DATASETS: PreloadedDatasetDef[] = [
  // ==================== NUMPY DATASETS ====================
  {
    id: "numpy-student-marks",
    name: "Student Marks Dataset",
    module: "NumPy",
    difficulty: "Beginner",
    description: "2D numerical score matrix for 20 students across 5 subjects. Ideal for computing row/column means, max, and standard deviation with axis parameters.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["NumPy Array Creation & Shape", "NumPy Vectorized Operations", "NumPy Aggregations & Axes"],
    suggestedConcept: "mean",
    suggestedOperation: "summary_statistics",
    csvText: `StudentID,Math,Physics,Chemistry,Biology,ComputerScience
101,88,92,85,79,95
102,74,68,72,80,78
103,95,98,91,89,100
104,62,55,60,68,64
105,81,84,78,85,88
106,90,87,93,91,94
107,58,64,61,70,66
108,79,82,88,80,84
109,92,90,96,94,98
110,69,73,68,75,72
111,85,89,82,87,90
112,77,80,75,81,83
113,94,91,95,90,96
114,66,70,64,72,68
115,83,86,89,84,88
116,91,93,88,92,95
117,72,69,74,76,78
118,88,85,90,89,92
119,60,65,62,67,64
120,96,99,94,97,98`
  },
  {
    id: "numpy-matrix-operations",
    name: "Matrix Operations Dataset",
    module: "NumPy",
    difficulty: "Intermediate",
    description: "Dense 2D and multi-dimensional numerical transformation matrices for practicing matrix dot products, determinants, transposes, and inversions.",
    rowsCount: 15,
    colsCount: 5,
    recommendedLessons: ["NumPy 2D & Multi-dimensional Arrays", "NumPy Linear Algebra & Dot Products"],
    suggestedConcept: "variance",
    suggestedOperation: "summary_statistics",
    csvText: `Vector_ID,Feature_A,Feature_B,Feature_C,Feature_D
V01,2.4,5.1,1.8,3.9
V02,1.2,3.8,4.5,2.1
V03,5.6,2.0,3.1,6.4
V04,3.3,4.7,2.9,1.5
V05,0.8,6.2,5.0,4.3
V06,4.1,1.5,6.3,2.8
V07,2.9,3.4,1.2,5.7
V08,6.0,4.1,3.8,2.0
V09,1.7,2.8,5.4,3.1
V10,3.5,5.9,2.2,4.8
V11,4.8,1.9,4.0,6.1
V12,2.1,6.5,3.3,1.9
V13,5.3,3.1,1.5,4.6
V14,0.9,4.2,6.1,2.7
V15,3.7,2.6,4.8,5.2`
  },
  {
    id: "numpy-sensor-readings",
    name: "Sensor Readings Dataset",
    module: "NumPy",
    difficulty: "Intermediate",
    description: "High-frequency IoT factory sensor logs (temperature, vibration, pressure, voltage) for boolean masking, threshold filtering, and noise removal.",
    rowsCount: 25,
    colsCount: 5,
    recommendedLessons: ["NumPy Indexing & Slicing", "NumPy Boolean Masking & Filtering"],
    suggestedConcept: "std_dev",
    suggestedOperation: "summary_statistics",
    csvText: `Timestamp,Temp_Celsius,Vibration_Hz,Pressure_PSI,Voltage_V
00:00:01,42.5,120.4,14.7,11.9
00:00:02,43.1,122.1,14.8,12.0
00:00:03,42.8,119.8,14.6,11.8
00:00:04,48.9,145.2,16.2,12.4
00:00:05,43.0,121.0,14.7,12.0
00:00:06,42.7,118.9,14.5,11.9
00:00:07,43.4,123.5,14.9,12.1
00:00:08,51.2,158.0,17.1,12.6
00:00:09,42.9,120.1,14.7,12.0
00:00:10,43.2,121.8,14.8,11.9
00:00:11,42.6,119.2,14.6,12.0
00:00:12,43.0,120.7,14.7,12.1
00:00:13,49.8,150.4,16.8,12.5
00:00:14,43.3,122.0,14.8,12.0
00:00:15,42.8,119.5,14.6,11.9
00:00:16,43.1,121.3,14.7,12.0
00:00:17,42.9,120.0,14.6,12.0
00:00:18,52.4,162.1,17.5,12.7
00:00:19,43.0,120.8,14.7,12.0
00:00:20,42.7,119.1,14.5,11.9
00:00:21,43.2,121.9,14.8,12.1
00:00:22,42.8,120.2,14.7,12.0
00:00:23,43.1,121.5,14.8,12.0
00:00:24,47.6,139.8,15.9,12.3
00:00:25,43.0,120.6,14.7,12.0`
  },
  {
    id: "numpy-random-numerical",
    name: "Random Numerical Dataset",
    module: "NumPy",
    difficulty: "Advanced",
    description: "Synthetic normal and uniform random distributions for practicing seed generation, reshaping, percentile calculations, and noise modeling.",
    rowsCount: 30,
    colsCount: 4,
    recommendedLessons: ["NumPy Random Sampling & Seed", "NumPy Aggregations & Axes"],
    suggestedConcept: "variance",
    suggestedOperation: "summary_statistics",
    csvText: `Sample_ID,Norm_Dist,Uniform_Dist,Exponential_Dist
S01,0.482,0.812,0.341
S02,-1.204,0.145,1.205
S03,0.891,0.923,0.112
S04,0.125,0.456,0.678
S05,-0.673,0.289,0.942
S06,1.452,0.634,0.215
S07,-0.312,0.781,0.489
S08,0.214,0.098,1.512
S09,-1.890,0.523,0.834
S10,0.763,0.867,0.198
S11,0.342,0.312,0.612
S12,-0.512,0.689,0.412
S13,1.120,0.245,0.891
S14,-0.891,0.912,0.145
S15,0.634,0.478,0.534
S16,0.012,0.156,1.023
S17,-1.432,0.834,0.312
S18,0.954,0.389,0.723
S19,0.289,0.612,0.445
S20,-0.156,0.745,0.589
S21,1.312,0.089,1.189
S22,-0.745,0.512,0.367
S23,0.523,0.823,0.256
S24,0.189,0.267,0.812
S25,-1.056,0.634,0.489
S26,0.834,0.412,0.634
S27,-0.245,0.890,0.178
S28,0.412,0.178,0.923
S29,1.089,0.723,0.312
S30,-0.612,0.556,0.567`
  },

  // ==================== PANDAS DATASETS ====================
  {
    id: "pandas-student-performance",
    name: "Student Performance Dataset",
    module: "Pandas",
    difficulty: "Beginner",
    description: "Student demographic data, weekly study hours, attendance rates, and final exam marks. Perfect for DataFrame filtering, column selection, and sorting.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Intro to Pandas DataFrames", "Data Filtering with Boolean Indexing"],
    suggestedConcept: "filtering",
    suggestedOperation: "summary_statistics",
    csvText: `Student_ID,Gender,Study_Hours,Attendance_Pct,Prev_Score,Final_Mark
ST-001,Female,14.5,92,85,89
ST-002,Male,8.0,78,65,71
ST-003,Female,18.2,96,90,95
ST-004,Male,5.5,65,58,60
ST-005,Female,12.0,88,78,82
ST-006,Male,15.8,94,88,91
ST-007,Female,9.5,82,72,76
ST-008,Male,11.2,85,75,80
ST-009,Female,19.0,98,92,97
ST-010,Male,7.2,70,62,65
ST-011,Female,13.8,90,82,86
ST-012,Male,10.5,84,76,79
ST-013,Female,16.4,95,89,93
ST-014,Male,6.8,68,60,63
ST-015,Female,14.0,91,84,87
ST-016,Male,17.5,96,91,94
ST-017,Female,8.8,79,70,74
ST-018,Male,12.5,89,80,84
ST-019,Female,5.0,62,55,58
ST-020,Male,20.0,99,95,98`
  },
  {
    id: "pandas-employee-salary",
    name: "Employee Salary Dataset",
    module: "Pandas",
    difficulty: "Beginner",
    description: "Corporate HR dataset containing department, job level, years of experience, and base salary. Excellent for GroupBy aggregations and salary rankings.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Pandas GroupBy & Aggregations", "Pandas Sorting & Ranking"],
    suggestedConcept: "groupby",
    suggestedOperation: "summary_statistics",
    csvText: `EmployeeID,Name,Department,JobLevel,YearsExp,AnnualSalary
EMP101,Alice Smith,Engineering,Senior,7,125000
EMP102,Bob Jones,Marketing,Mid,4,72000
EMP103,Charlie Brown,Engineering,Lead,10,158000
EMP104,Diana Prince,Sales,Senior,6,110000
EMP105,Evan Wright,HR,Mid,3,65000
EMP106,Fiona Gallagher,Engineering,Junior,2,82000
EMP107,George Clark,Sales,Mid,5,85000
EMP108,Hannah Abbott,Marketing,Lead,9,135000
EMP109,Ian Malcolm,Data Science,Senior,8,142000
EMP110,Julia Roberts,HR,Lead,11,128000
EMP111,Kevin Bacon,Engineering,Mid,5,98000
EMP112,Laura Croft,Data Science,Mid,4,105000
EMP113,Michael Scott,Sales,Manager,12,145000
EMP114,Nina Nina,Marketing,Junior,1,55000
EMP115,Oscar Martinez,Finance,Senior,8,118000
EMP116,Pam Beesly,HR,Junior,2,58000
EMP117,Quentin Tarantino,Design,Lead,9,130000
EMP118,Rachel Green,Sales,Mid,4,78000
EMP119,Steve Rogers,Engineering,Manager,14,175000
EMP120,Tony Stark,Data Science,Lead,12,190000`
  },
  {
    id: "pandas-product-sales",
    name: "Product Sales Dataset",
    module: "Pandas",
    difficulty: "Intermediate",
    description: "E-commerce store sales transactions with product category, unit prices, quantity, and total sales revenue for cross-tabulation and pivoting.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Pandas Pivot Tables & Cross-tabulation", "Pandas GroupBy & Aggregations"],
    suggestedConcept: "pivot_table",
    suggestedOperation: "summary_statistics",
    csvText: `OrderID,Category,Product,UnitPrice,Quantity,TotalRevenue
ORD-501,Electronics,Wireless Earbuds,79.99,3,239.97
ORD-502,Furniture,Ergonomic Chair,249.50,1,249.50
ORD-503,Electronics,Mechanical Keyboard,119.00,2,238.00
ORD-504,Apparel,Running Shoes,89.95,2,179.90
ORD-505,Furniture,Standing Desk,499.00,1,499.00
ORD-506,Electronics,4K Monitor,329.99,2,659.98
ORD-507,Apparel,Cotton Hoodie,45.00,4,180.00
ORD-508,Beauty,Skincare Set,59.00,3,177.00
ORD-509,Electronics,USB-C Hub,35.50,5,177.50
ORD-510,Furniture,Bookshelf,120.00,2,240.00
ORD-511,Apparel,Denim Jacket,75.00,2,150.00
ORD-512,Beauty,Hair Dryer,85.00,1,85.00
ORD-513,Electronics,Gaming Mouse,59.99,3,179.97
ORD-514,Furniture,Desk Lamp,39.90,4,159.60
ORD-515,Apparel,Workout Pants,50.00,3,150.00
ORD-516,Electronics,Bluetooth Speaker,99.00,2,198.00
ORD-517,Beauty,Face Serum,42.00,4,168.00
ORD-518,Furniture,Office Sofa,850.00,1,850.00
ORD-519,Apparel,Leather Belt,30.00,3,90.00
ORD-520,Electronics,Webcam HD,69.99,2,139.98
ORD-521,Beauty,Perfume Spray,110.00,1,110.00
ORD-522,Furniture,Monitor Arm,79.00,2,158.00
ORD-523,Apparel,Sunglasses,125.00,1,125.00
ORD-524,Electronics,External SSD 1TB,129.99,2,259.98
ORD-525,Beauty,Makeup Palette,48.00,3,144.00`
  },
  {
    id: "pandas-customer-orders",
    name: "Customer Orders Dataset",
    module: "Pandas",
    difficulty: "Intermediate",
    description: "Relational customer details and order history dataset for practicing inner, left, and right DataFrame merges and joins.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Merging & Joining DataFrames", "Concatenating Tables"],
    suggestedConcept: "merge",
    suggestedOperation: "summary_statistics",
    csvText: `CustomerID,CustomerName,Region,OrderID,OrderDate,OrderAmount
CUST-10,Alice Cooper,North,ORD-901,2026-06-01,450.00
CUST-11,Bob Vance,East,ORD-902,2026-06-02,120.50
CUST-12,Carol Danvers,West,ORD-903,2026-06-03,890.00
CUST-13,David Banner,South,ORD-904,2026-06-04,310.25
CUST-14,Emma Watson,North,ORD-905,2026-06-05,670.80
CUST-15,Frank Castle,East,ORD-906,2026-06-06,215.00
CUST-16,Grace Hopper,West,ORD-907,2026-06-07,1450.00
CUST-17,Hank Pym,South,ORD-908,2026-06-08,530.40
CUST-18,Iris West,North,ORD-909,2026-06-09,920.00
CUST-19,John Snow,East,ORD-910,2026-06-10,380.00
CUST-20,Kate Bishop,West,ORD-911,2026-06-11,740.50
CUST-21,Loki Laufeyson,South,ORD-912,2026-06-12,110.00
CUST-22,Matt Murdock,North,ORD-913,2026-06-13,620.00
CUST-23,Natasha Romanoff,East,ORD-914,2026-06-14,1280.00
CUST-24,Otto Octavius,West,ORD-915,2026-06-15,490.30
CUST-25,Peter Parker,South,ORD-916,2026-06-16,250.00
CUST-26,Quentin Beck,North,ORD-917,2026-06-17,830.00
CUST-27,Reed Richards,East,ORD-918,2026-06-18,1590.00
CUST-28,Susan Storm,West,ORD-919,2026-06-19,710.60
CUST-29,Tony Stark,South,ORD-920,2026-06-20,3400.00`
  },
  {
    id: "pandas-movie-ratings",
    name: "Movie Ratings Dataset",
    module: "Pandas",
    difficulty: "Intermediate",
    description: "Film metadata dataset including title, primary genre, release year, budget, box office revenue, and IMDb rating scores.",
    rowsCount: 20,
    colsCount: 7,
    recommendedLessons: ["Pandas String & Datetime Methods", "Data Filtering with Boolean Indexing"],
    suggestedConcept: "sorting",
    suggestedOperation: "summary_statistics",
    csvText: `MovieID,Title,Genre,ReleaseYear,Budget_M,Revenue_M,IMDbRating
M01,Inception,Sci-Fi,2010,160,836.8,8.8
M02,The Dark Knight,Action,2008,185,1006.0,9.0
M03,Interstellar,Sci-Fi,2014,165,773.8,8.7
M04,Parasite,Thriller,2019,11,263.1,8.5
M05,Avengers: Endgame,Action,2019,356,2798.0,8.4
M06,Pulp Fiction,Crime,1994,8,213.9,8.9
M07,Spirited Away,Animation,2001,19,395.8,8.6
M08,Whiplash,Drama,2014,3,49.4,8.5
M09,Spider-Man: Into the Spider-Verse,Animation,2018,90,384.3,8.4
M10,The Matrix,Sci-Fi,1999,63,467.2,8.7
M11,Gladiator,Action,2000,103,503.2,8.5
M12,La La Land,Musical,2016,30,447.4,8.0
M13,Django Unchained,Western,2012,100,426.1,8.5
M14,The Prestige,Mystery,2006,40,109.7,8.5
M15,Wall-E,Animation,2008,180,521.3,8.4
M16,Coco,Animation,2017,175,807.8,8.4
M17,Joker,Crime,2019,55,1074.0,8.4
M18,Dunkirk,War,2017,100,527.0,7.8
M19,Get Out,Horror,2017,4.5,255.4,7.7
M20,Oppenheimer,Biography,2023,100,957.0,8.9`
  },
  {
    id: "pandas-supermarket-sales",
    name: "Supermarket Sales Dataset",
    module: "Pandas",
    difficulty: "Advanced",
    description: "Historical supermarket transaction records tracking branch locations, customer types, payment methods, gross income, and customer ratings.",
    rowsCount: 25,
    colsCount: 8,
    recommendedLessons: ["Pandas Apply & Custom Lambda Functions", "Pandas Pivot Tables & Cross-tabulation"],
    suggestedConcept: "pivot_table",
    suggestedOperation: "summary_statistics",
    csvText: `InvoiceID,Branch,CustomerType,Gender,ProductLine,Tax_5Pct,TotalAmount,Rating
INV-1001,Branch A,Member,Female,Health and beauty,13.08,274.68,9.1
INV-1002,Branch C,Normal,Male,Electronic accessories,4.61,96.81,8.9
INV-1003,Branch A,Normal,Female,Home and lifestyle,18.13,380.73,7.4
INV-1004,Branch A,Member,Male,Health and beauty,15.25,320.25,8.4
INV-1005,Branch B,Normal,Male,Sports and travel,28.10,590.10,5.3
INV-1006,Branch C,Normal,Male,Electronic accessories,21.50,451.50,7.8
INV-1007,Branch A,Member,Female,Food and beverages,24.15,507.15,9.5
INV-1008,Branch B,Normal,Female,Fashion accessories,11.20,235.20,8.0
INV-1009,Branch C,Member,Male,Health and beauty,8.40,176.40,6.9
INV-1010,Branch B,Member,Female,Food and beverages,19.30,405.30,9.2
INV-1011,Branch A,Normal,Male,Sports and travel,14.80,310.80,7.1
INV-1012,Branch C,Member,Female,Electronic accessories,32.40,680.40,8.8
INV-1013,Branch B,Normal,Female,Home and lifestyle,22.10,464.10,8.3
INV-1014,Branch A,Member,Male,Fashion accessories,9.50,199.50,6.5
INV-1015,Branch C,Normal,Male,Food and beverages,27.80,583.80,9.0
INV-1016,Branch B,Member,Female,Health and beauty,16.40,344.40,8.7
INV-1017,Branch A,Normal,Female,Electronic accessories,12.90,270.90,7.9
INV-1018,Branch C,Member,Male,Sports and travel,25.60,537.60,8.2
INV-1019,Branch B,Normal,Male,Home and lifestyle,10.20,214.20,6.8
INV-1020,Branch A,Member,Female,Fashion accessories,30.10,632.10,9.4
INV-1021,Branch C,Normal,Female,Food and beverages,18.50,388.50,8.1
INV-1022,Branch B,Member,Male,Health and beauty,21.30,447.30,8.6
INV-1023,Branch A,Normal,Male,Electronic accessories,7.80,163.80,7.3
INV-1024,Branch C,Member,Female,Sports and travel,29.40,617.40,9.1
INV-1025,Branch B,Normal,Female,Home and lifestyle,14.20,298.20,7.7`
  },

  // ==================== DATA CLEANING DATASETS ====================
  {
    id: "cleaning-missing-values",
    name: "Missing Values Dataset",
    module: "Data Cleaning",
    difficulty: "Beginner",
    description: "Raw dataset containing nulls, NaNs, and blank strings across multiple columns for testing imputation strategies (mean/median/mode fill).",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Identifying & Counting Null Values", "Imputing Missing Data (Mean/Median/Mode)"],
    suggestedConcept: "missing_values",
    suggestedOperation: "missing_value_check",
    csvText: `App_Name,Category,Rating,Reviews_Count,Installs,Price_USD
InstaPhoto,SOCIAL,4.5,150,5000,0
ChatConnect,COMMUNICATION,,80,1000,0
GameQuest,GAME,4.2,450,20000,1.99
InstaPhoto,SOCIAL,4.5,150,5000,0
DataVisualizer,PRODUCTIVITY,3.8,12,100,4.99
HealthTrack,HEALTH,4.8,,500,0
GameQuest,GAME,4.2,450,20000,1.99
NewsExpress,NEWS,2.9,35,800,0
FitPal,HEALTH,,210,3000,2.99
TaskMaster,PRODUCTIVITY,4.6,890,50000,0
PhotoEditorPro,PHOTOGRAPHY,4.1,,12000,3.99
FinanceTracker,FINANCE,4.7,340,8000,0
WeatherLive,WEATHER,,95,2500,0
RecipeBook,FOOD,4.3,180,,1.49
SleepSound,LIFESTYLE,4.4,220,4000,0
LanguageLearner,EDUCATION,4.9,1500,100000,0
PodcastPlayer,NEWS,3.9,,1500,0
CryptoWallet,FINANCE,4.0,410,9000,
BudgetPlanner,FINANCE,4.5,280,6000,0
MindfulnessApp,HEALTH,,190,3500,4.99`
  },
  {
    id: "cleaning-duplicate-records",
    name: "Duplicate Records Dataset",
    module: "Data Cleaning",
    difficulty: "Beginner",
    description: "Customer account ledger containing exact and partial duplicate rows to practice identifying and removing duplicate records with drop_duplicates.",
    rowsCount: 20,
    colsCount: 5,
    recommendedLessons: ["Detecting & Removing Duplicate Rows"],
    suggestedConcept: "duplicate_rows",
    suggestedOperation: "duplicate_check",
    csvText: `Account_ID,Full_Name,Email_Address,City,Signup_Date
ACC-101,Sarah Connor,sarah@skynet.com,Los Angeles,2026-01-15
ACC-102,John Doe,johndoe@gmail.com,New York,2026-02-10
ACC-103,Alice Johnson,alice@tech.org,Chicago,2026-03-01
ACC-101,Sarah Connor,sarah@skynet.com,Los Angeles,2026-01-15
ACC-104,Bob Smith,bob.smith@yahoo.com,Houston,2026-03-12
ACC-102,John Doe,johndoe@gmail.com,New York,2026-02-10
ACC-105,Emma Watson,emma@actor.io,London,2026-04-05
ACC-106,Charlie Brown,charlie@peanuts.com,Minneapolis,2026-04-18
ACC-103,Alice Johnson,alice@tech.org,Chicago,2026-03-01
ACC-107,David Miller,david@company.com,Phoenix,2026-05-02
ACC-108,Eva Green,eva@cinema.fr,Paris,2026-05-15
ACC-104,Bob Smith,bob.smith@yahoo.com,Houston,2026-03-12
ACC-109,Frank Wright,frank@design.net,Seattle,2026-06-01
ACC-110,Grace Kelly,grace@royal.mc,Monaco,2026-06-10
ACC-105,Emma Watson,emma@actor.io,London,2026-04-05
ACC-111,Henry Cavill,henry@hero.com,Jersey,2026-06-20
ACC-112,Iris West,iris@flash.com,Central City,2026-07-01
ACC-107,David Miller,david@company.com,Phoenix,2026-05-02
ACC-113,Jack Sparrow,jack@blackpearl.org,Tortuga,2026-07-10
ACC-114,Karen Gillan,karen@space.com,Inverness,2026-07-15`
  },
  {
    id: "cleaning-outlier-detection",
    name: "Outlier Detection Dataset",
    module: "Data Cleaning",
    difficulty: "Intermediate",
    description: "Financial transaction logs containing extreme anomalous values to test Z-score, standard deviation, and Interquartile Range (IQR) fence boundaries.",
    rowsCount: 25,
    colsCount: 5,
    recommendedLessons: ["Detecting Outliers with Z-Score & IQR", "Handling & Trimming Outliers"],
    suggestedConcept: "outliers",
    suggestedOperation: "summary_statistics",
    csvText: `Txn_ID,Customer_Age,Txn_Amount_USD,Account_Balance,Risk_Score
TX-801,28,45.20,3200,0.12
TX-802,34,89.50,5400,0.18
TX-803,42,120.00,8100,0.22
TX-804,22,15000.00,1200,0.95
TX-805,51,62.30,14200,0.08
TX-806,29,35.00,2800,0.15
TX-807,38,110.40,6900,0.20
TX-808,65,78.90,22500,0.05
TX-809,19,25000.00,800,0.99
TX-810,45,95.00,9800,0.14
TX-811,31,52.80,4100,0.10
TX-812,58,140.20,18500,0.11
TX-813,26,42.00,3100,0.13
TX-814,37,88.00,6200,0.17
TX-815,49,18000.00,11000,0.89
TX-816,33,65.50,5000,0.12
TX-817,41,105.00,7800,0.19
TX-818,27,38.90,2900,0.14
TX-819,53,115.00,15400,0.09
TX-820,36,72.40,5800,0.16
TX-821,24,32000.00,1500,0.98
TX-822,48,92.10,10200,0.11
TX-823,30,48.60,3900,0.13
TX-824,61,125.00,19800,0.07
TX-825,35,81.00,5600,0.15`
  },
  {
    id: "cleaning-incorrect-datatypes",
    name: "Incorrect Data Types Dataset",
    module: "Data Cleaning",
    difficulty: "Intermediate",
    description: "Dataset where numeric columns contain dollar signs ($), commas (,), and string formatted dates requiring parsing and cast conversions.",
    rowsCount: 20,
    colsCount: 5,
    recommendedLessons: ["Converting Column Data Types (astype, to_numeric)", "Parsing Strings & Currency Values"],
    suggestedConcept: "data_types",
    suggestedOperation: "summary_statistics",
    csvText: `Record_ID,Price_Str,Quantity_Str,Date_String,In_Stock
R-101,$1,250.50,10,2026/01/15,TRUE
R-102,$890.00,5,2026/01/18,true
R-103,$3,400.75,12,2026/02/01,FALSE
R-104,$450.20,8,2026/02/10,True
R-105,$2,100.00,15,2026/02/22,false
R-106,$780.90,6,2026/03/05,TRUE
R-107,$5,650.00,20,2026/03/12,true
R-108,$320.40,4,2026/03/25,FALSE
R-109,$1,890.00,9,2026/04/02,True
R-110,$950.50,7,2026/04/15,true
R-111,$4,200.00,18,2026/04/28,FALSE
R-112,$620.00,3,2026/05/10,TRUE
R-113,$2,850.25,11,2026/05/20,true
R-114,$1,120.00,14,2026/06/01,FALSE
R-115,$3,900.00,16,2026/06/15,True
R-116,$840.50,5,2026/06/28,true
R-117,$5,100.00,22,2026/07/04,FALSE
R-118,$1,450.00,8,2026/07/12,TRUE
R-119,$2,980.75,13,2026/07/20,true
R-120,$710.00,6,2026/07/25,FALSE`
  },
  {
    id: "cleaning-messy-customer-data",
    name: "Messy Customer Dataset",
    module: "Data Cleaning",
    difficulty: "Advanced",
    description: "Real-world messy customer CRM records combining missing fields, duplicate rows, irregular text capitalization, and extreme monetary outliers.",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["Comprehensive Data Cleaning Pipeline", "Detecting Outliers with Z-Score & IQR"],
    suggestedConcept: "missing_values",
    suggestedOperation: "missing_value_check",
    csvText: `Cust_ID,Full_Name,Email,City,Age,Spent_USD,Status
C-301,ALICE SMITH,alice@tech.com,NEW YORK,29,1250.00,Active
C-302,bob jones,bob.j@gmail.com,los angeles,,450.50,Active
C-303,Charlie Brown,charlie@corp.org,Chicago,42,98000.00,VIP
C-301,ALICE SMITH,alice@tech.com,NEW YORK,29,1250.00,Active
C-304,Diana Prince,,Houston,35,890.00,Active
C-305,EVAN WRIGHT,evan@hr.net,SEATTLE,31,,Inactive
C-306,fiona gallagher,fiona@chicago.io,Chicago,24,320.00,Active
C-307,George Clark,george@sales.com,Phoenix,48,1500.00,VIP
C-308,HANNAH ABBOTT,hannah@tech.com,BOSTON,,2100.00,Active
C-309,ian malcolm,ian@dino.org,Dallas,52,145000.00,VIP
C-310,Julia Roberts,julia@cinema.com,Los Angeles,38,3400.00,Active
C-302,bob jones,bob.j@gmail.com,los angeles,,450.50,Active
C-311,Kevin Bacon,kevin@actor.net,Philadelphia,41,1800.00,Active
C-312,LAURA CROFT,laura@tomb.com,LONDON,30,5200.00,VIP
C-313,michael scott,michael@dunder.com,Scranton,45,,Active
C-314,Nina Nina,nina@fashion.io,New York,26,950.00,Active
C-315,OSCAR MARTINEZ,oscar@dunder.com,SCRANTON,39,2800.00,Active
C-316,pam beesly,pam@dunder.com,Scranton,33,1100.00,Inactive
C-317,Quentin T,quentin@pulp.com,Los Angeles,47,8900.00,VIP
C-318,RACHEL GREEN,rachel@blooming.com,NEW YORK,28,,Active
C-319,Steve Rogers,steve@avengers.org,Brooklyn,102,15000.00,VIP
C-320,Tony Stark,tony@stark.com,Malibu,48,2500000.00,VIP
C-305,EVAN WRIGHT,evan@hr.net,SEATTLE,31,,Inactive
C-321,Bruce Wayne,bruce@wayne.com,Gotham,40,1800000.00,VIP
C-322,Clark Kent,clark@dailyplanet.com,Metropolis,35,620.00,Active`
  },

  // ==================== STATISTICS DATASETS ====================
  {
    id: "stats-student-scores",
    name: "Student Scores Dataset",
    module: "Statistics",
    difficulty: "Beginner",
    description: "Standardized test score distributions across regional exam centers for computing mean, median, mode, variance, and standard deviation.",
    rowsCount: 25,
    colsCount: 5,
    recommendedLessons: ["Measures of Central Tendency", "Measures of Dispersion & Variance"],
    suggestedConcept: "mean",
    suggestedOperation: "summary_statistics",
    csvText: `Score_ID,Center_Code,Math_Score,Reading_Score,Writing_Score
SC-101,Center_A,78,82,80
SC-102,Center_A,65,70,68
SC-103,Center_B,92,95,94
SC-104,Center_B,55,60,58
SC-105,Center_A,84,88,86
SC-106,Center_C,72,75,73
SC-107,Center_C,89,91,90
SC-108,Center_A,60,65,62
SC-109,Center_B,95,98,96
SC-110,Center_C,76,80,78
SC-111,Center_A,81,85,83
SC-112,Center_B,68,72,70
SC-113,Center_C,90,92,91
SC-114,Center_A,58,62,60
SC-115,Center_B,86,89,88
SC-116,Center_C,74,78,76
SC-117,Center_A,91,94,93
SC-118,Center_B,62,66,64
SC-119,Center_C,83,87,85
SC-120,Center_A,77,81,79
SC-121,Center_B,88,90,89
SC-122,Center_C,69,73,71
SC-123,Center_A,94,96,95
SC-124,Center_B,71,74,72
SC-125,Center_C,85,88,86`
  },
  {
    id: "stats-population-statistics",
    name: "Population Statistics Dataset",
    module: "Statistics",
    difficulty: "Intermediate",
    description: "Global regional demographic population metrics for assessing skewness, kurtosis, quartiles, and percentiles.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Distribution Shapes & Skewness", "Percentiles & Quartiles"],
    suggestedConcept: "std_dev",
    suggestedOperation: "summary_statistics",
    csvText: `Region_ID,Territory_Name,Population_M,Median_Age,Life_Exp_Years,GDP_Per_Capita
REG-01,North America,370.5,38.5,78.9,65000
REG-02,Western Europe,195.2,42.1,81.4,52000
REG-03,East Asia,1620.0,39.0,77.5,22000
REG-04,South Asia,1890.0,27.6,69.8,4200
REG-05,Latin America,650.0,31.2,75.2,9800
REG-06,Sub-Saharan Africa,1150.0,19.4,61.5,2100
REG-07,Eastern Europe,290.0,41.0,73.8,18500
REG-08,Middle East,410.0,26.8,74.1,28000
REG-09,Oceania,42.0,37.2,82.5,58000
REG-10,Southeast Asia,675.0,30.5,72.4,8500
REG-11,Nordics,27.5,42.8,83.1,68000
REG-12,Central Asia,78.0,28.4,70.5,6500
REG-13,Caribbean,44.0,32.0,73.0,11200
REG-14,North Africa,250.0,25.5,71.8,4900
REG-15,Melanesia,11.5,23.1,65.8,3200
REG-16,Micronesia,0.5,26.0,72.0,4100
REG-17,Polynesia,0.7,28.5,74.5,5200
REG-18,Southern Europe,150.0,44.5,82.0,34000
REG-19,Baltics,6.0,43.2,76.5,24500
REG-20,British Isles,67.0,40.5,81.0,48000`
  },
  {
    id: "house-prices-dataset",
    name: "House Prices Dataset",
    module: "Statistics",
    difficulty: "Intermediate",
    description: "Residential property attributes and market values for computing Pearson correlation, linear regression models, and feature relationships.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Pearson & Spearman Correlation", "Covariance & Feature Relationships", "Linear & Multiple Regression", "Overfitting & Regularization (Lasso/Ridge)"],
    suggestedConcept: "variance",
    suggestedOperation: "summary_statistics",
    csvText: `House_ID,Area_SqFt,Bedrooms,Bathrooms,Age_Years,Price_USD
H-101,1500,3,2,12,320000
H-102,2200,4,2.5,5,480000
H-103,1100,2,1,25,210000
H-104,2800,4,3,2,620000
H-105,1850,3,2,8,390000
H-106,3100,5,3.5,1,750000
H-107,1350,2,1.5,18,260000
H-108,2050,4,2.5,6,440000
H-109,1600,3,2,15,310000
H-110,2500,4,3,4,550000
H-111,1200,2,1,30,220000
H-112,2900,5,3.5,3,680000
H-113,1750,3,2,10,360000
H-114,2400,4,2.5,7,510000
H-115,1400,3,1.5,20,280000
H-116,3300,5,4,2,820000
H-117,1950,3,2,9,410000
H-118,2150,4,2.5,11,460000
H-119,1050,2,1,35,195000
H-120,2700,4,3,5,600000`
  },
  {
    id: "stats-health-records",
    name: "Health Records Dataset",
    module: "Statistics",
    difficulty: "Advanced",
    description: "Clinical patient biometrics (blood pressure, cholesterol, BMI, fasting blood sugar) for hypothesis testing, t-tests, and confidence interval estimation.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Hypothesis Testing & p-values", "Confidence Intervals & Normal Curve"],
    suggestedConcept: "std_dev",
    suggestedOperation: "summary_statistics",
    csvText: `Patient_ID,Age,BMI,Systolic_BP,Cholesterol_Mg,Fasting_Glucose
P-501,45,26.4,128,210,95
P-502,52,31.2,142,245,112
P-503,38,22.8,118,185,88
P-504,61,28.9,136,230,105
P-505,29,21.5,112,170,82
P-506,48,34.0,150,260,128
P-507,55,27.8,132,215,98
P-508,33,24.1,120,192,90
P-509,67,29.5,145,238,115
P-510,41,25.3,125,205,92
P-511,50,32.8,148,255,122
P-512,36,23.0,116,180,85
P-513,58,30.1,139,228,108
P-514,27,20.8,110,165,80
P-515,64,33.5,152,268,135
P-516,43,26.9,130,212,96
P-517,49,28.2,135,222,102
P-518,31,22.1,114,175,84
P-519,56,31.8,144,248,118
P-520,39,24.8,122,198,91
P-521,62,29.2,138,232,106
P-522,46,27.2,129,218,97
P-523,53,30.5,141,240,110
P-524,35,22.6,117,182,86
P-525,60,32.0,146,252,120`
  },

  // ==================== VISUALIZATION DATASETS ====================
  {
    id: "iris-dataset",
    name: "Iris Dataset",
    module: "Data Visualization",
    difficulty: "Beginner",
    description: "Classic flower measurement dataset (sepal length/width, petal length/width) ideal for scatter plots, distribution plots, and classification models.",
    rowsCount: 25,
    colsCount: 5,
    recommendedLessons: ["Scatter Plots & Relationship Mapping", "Box Plots & Distribution Visuals", "Train-Test Split & Validation", "Logistic Regression & Classification"],
    suggestedConcept: "scatter_plot",
    suggestedOperation: "summary_statistics",
    csvText: `SepalLength,SepalWidth,PetalLength,PetalWidth,Species
5.1,3.5,1.4,0.2,setosa
4.9,3.0,1.4,0.2,setosa
4.7,3.2,1.3,0.2,setosa
4.6,3.1,1.5,0.2,setosa
5.0,3.6,1.4,0.2,setosa
7.0,3.2,4.7,1.4,versicolor
6.4,3.2,4.5,1.5,versicolor
6.9,3.1,4.9,1.5,versicolor
5.5,2.3,4.0,1.3,versicolor
6.5,2.8,4.6,1.5,versicolor
6.3,3.3,6.0,2.5,virginica
5.8,2.7,5.1,1.9,virginica
7.1,3.0,5.9,2.1,virginica
6.3,2.9,5.6,1.8,virginica
6.5,3.0,5.8,2.2,virginica
5.4,3.9,1.7,0.4,setosa
4.6,3.4,1.4,0.3,setosa
5.0,3.4,1.5,0.2,setosa
6.1,2.8,4.0,1.3,versicolor
6.3,2.5,4.9,1.5,versicolor
6.4,2.9,4.3,1.3,versicolor
6.2,2.8,4.8,1.8,virginica
7.7,3.8,6.7,2.2,virginica
6.0,2.2,5.0,1.5,virginica
6.9,3.2,5.7,2.3,virginica`
  },
  {
    id: "titanic-dataset",
    name: "Titanic Dataset",
    module: "Data Visualization",
    difficulty: "Beginner",
    description: "Historical passenger manifest with survival status, passenger class, gender, age, and ticket fare for categorical plots and classification models.",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["Bar Charts & Categorical Plots", "Heatmaps & Correlation Grids", "Decision Trees & Random Forests", "Model Evaluation Metrics"],
    suggestedConcept: "bar_chart",
    suggestedOperation: "summary_statistics",
    csvText: `PassengerId,Survived,Pclass,Sex,Age,SibSp,Fare
1,0,3,male,22,1,7.25
2,1,1,female,38,1,71.28
3,1,3,female,26,0,7.925
4,1,1,female,35,1,53.10
5,0,3,male,35,0,8.05
6,0,3,male,27,0,8.458
7,0,1,male,54,0,51.86
8,0,3,male,2,3,21.07
9,1,3,female,27,0,11.133
10,1,2,female,14,1,30.07
11,1,3,female,4,1,16.70
12,1,1,female,58,0,26.55
13,0,3,male,20,0,8.05
14,0,3,male,39,1,31.275
15,0,3,female,14,0,7.854
16,1,2,female,55,0,16.00
17,0,3,male,2,4,29.125
18,1,2,male,30,0,13.00
19,0,3,female,31,1,18.00
20,1,3,female,22,0,7.225
21,0,2,male,35,0,26.00
22,1,2,male,34,0,13.00
23,1,3,female,15,0,8.029
24,1,1,male,28,0,35.50
25,0,3,female,8,3,21.075`
  },
  {
    id: "viz-netflix-movies",
    name: "Netflix Movies Dataset",
    module: "Data Visualization",
    difficulty: "Intermediate",
    description: "Netflix media catalog metadata including release year, genre, duration in minutes, and user rating score for line trends and histograms.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Line Charts & Timeseries Trends", "Histograms & Frequency Density"],
    suggestedConcept: "histogram",
    suggestedOperation: "summary_statistics",
    csvText: `Show_ID,Title,Genre,ReleaseYear,Duration_Min,RatingScore
NET-01,Stranger Things,Sci-Fi,2016,50,8.7
NET-02,The Crown,Drama,2016,58,8.6
NET-03,Squid Game,Thriller,2021,55,8.0
NET-04,Bridgerton,Romance,2020,60,7.4
NET-05,The Queen's Gambit,Drama,2020,56,8.6
NET-06,Money Heist,Crime,2017,48,8.2
NET-07,Dark,Sci-Fi,2017,52,8.7
NET-08,Ozark,Crime,2017,60,8.5
NET-09,Narcos,Crime,2015,49,8.8
NET-10,Wednesday,Fantasy,2022,45,8.1
NET-11,Mindhunter,Crime,2017,54,8.6
NET-12,Peaky Blinders,Drama,2013,55,8.8
NET-13,Black Mirror,Sci-Fi,2011,62,8.7
NET-14,The Witcher,Fantasy,2019,60,8.1
NET-15,Cobra Kai,Action,2018,34,8.5
NET-16,Lucifer,Fantasy,2016,44,8.1
NET-17,Sex Education,Comedy,2019,50,8.3
NET-18,Lupin,Crime,2021,46,7.5
NET-19,Outer Banks,Drama,2020,50,7.6
NET-20,Emily in Paris,Comedy,2020,30,6.9
NET-21,You,Thriller,2018,45,7.7
NET-22,Breaking Bad,Crime,2008,49,9.5
NET-23,Better Call Saul,Crime,2015,50,8.9
NET-24,BoJack Horseman,Animation,2014,25,8.8
NET-25,Heartstopper,Romance,2022,30,8.6`
  },
  {
    id: "viz-global-population",
    name: "Global Population Dataset",
    module: "Data Visualization",
    difficulty: "Intermediate",
    description: "Country population growth metrics from 1980 to 2025 for timeseries line plots and stacked area chart visualization.",
    rowsCount: 20,
    colsCount: 6,
    recommendedLessons: ["Line Charts & Timeseries Trends"],
    suggestedConcept: "line_chart",
    suggestedOperation: "summary_statistics",
    csvText: `Country,Pop_1980_M,Pop_1995_M,Pop_2010_M,Pop_2020_M,Pop_2025_M
China,981.2,1211.0,1337.7,1411.1,1408.0
India,696.8,964.3,1234.3,1380.0,1430.0
United States,227.2,266.3,309.3,331.5,340.0
Indonesia,147.5,196.8,241.8,273.5,280.0
Pakistan,78.1,123.1,179.4,220.9,240.0
Brazil,121.2,162.8,196.8,212.6,216.0
Nigeria,73.5,108.0,158.5,206.1,225.0
Bangladesh,80.6,115.2,148.4,164.7,173.0
Japan,116.8,125.5,128.1,126.3,123.0
Mexico,68.3,91.6,114.1,128.9,132.0
Germany,78.3,81.7,81.8,83.2,84.0
United Kingdom,56.3,58.0,62.8,67.1,68.5
France,53.9,57.8,62.9,67.4,68.2
Italy,56.4,56.8,59.3,59.6,58.8
South Korea,38.1,45.1,49.6,51.8,51.5
Canada,24.5,29.3,34.0,38.0,40.0
Australia,14.7,18.1,22.0,25.7,27.0
Saudi Arabia,9.8,18.4,27.4,34.8,37.0
South Africa,29.1,41.4,51.1,59.3,62.0
Argentina,27.9,34.8,40.8,45.4,47.0`
  },
  {
    id: "viz-sales-dashboard",
    name: "Sales Dashboard Dataset",
    module: "Data Visualization",
    difficulty: "Advanced",
    description: "Quarterly sales revenue, regional margins, and product performance metrics for building executive dashboard layouts with Matplotlib & Seaborn.",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["Subplots & Multi-chart Dashboards", "Customizing Plot Aesthetics & Themes"],
    suggestedConcept: "bar_chart",
    suggestedOperation: "summary_statistics",
    csvText: `Quarter,Region,Product_Line,Sales_Revenue_K,Cost_K,Profit_Margin_Pct,Satisfaction_Score
Q1_2026,North,Hardware,450,280,37.8,8.9
Q1_2026,South,Hardware,380,240,36.8,8.4
Q1_2026,East,Software,620,180,71.0,9.2
Q1_2026,West,Software,710,210,70.4,9.5
Q2_2026,North,Hardware,480,290,39.6,9.0
Q2_2026,South,Hardware,410,250,39.0,8.6
Q2_2026,East,Software,680,190,72.1,9.3
Q2_2026,West,Software,750,220,70.7,9.6
Q3_2026,North,Services,290,180,37.9,8.2
Q3_2026,South,Services,260,165,36.5,8.0
Q3_2026,East,Hardware,510,320,37.3,8.7
Q3_2026,West,Hardware,590,360,39.0,8.9
Q4_2026,North,Software,820,240,70.7,9.7
Q4_2026,South,Software,740,220,70.3,9.4
Q4_2026,East,Services,340,210,38.2,8.5
Q4_2026,West,Services,390,230,41.0,8.8
Q1_2026,Central,Hardware,310,200,35.5,8.1
Q2_2026,Central,Software,540,160,70.4,9.1
Q3_2026,Central,Services,220,140,36.4,7.9
Q4_2026,Central,Software,680,190,72.1,9.3
Q1_2026,North,Services,270,170,37.0,8.3
Q2_2026,South,Services,250,160,36.0,8.1
Q3_2026,East,Software,640,185,71.1,9.2
Q4_2026,West,Hardware,620,370,40.3,9.0
Q4_2026,Central,Hardware,360,220,38.9,8.5`
  },
  {
    id: "viz-covid-statistics",
    name: "COVID Statistics Dataset",
    module: "Data Visualization",
    difficulty: "Advanced",
    description: "Daily infection rates, recovery metrics, ICU admissions, and vaccination percentages for epidemic data visuals.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Line Charts & Timeseries Trends", "Dual-axis & Advanced Plots"],
    suggestedConcept: "line_chart",
    suggestedOperation: "summary_statistics",
    csvText: `Date,New_Cases,Recoveries,Deaths,ICU_Patients,Vax_Pct
2026-01-01,1250,980,12,45,65.2
2026-01-02,1420,1050,14,48,65.5
2026-01-03,1680,1120,15,52,65.8
2026-01-04,1950,1280,18,58,66.1
2026-01-05,2100,1400,20,64,66.4
2026-01-06,2450,1550,22,70,66.8
2026-01-07,2800,1720,25,76,67.1
2026-01-08,2600,1850,24,74,67.5
2026-01-09,2350,1920,21,69,67.8
2026-01-10,2100,2050,19,65,68.2
2026-01-11,1850,2150,16,59,68.5
2026-01-12,1600,2200,14,54,68.9
2026-01-13,1400,2100,12,49,69.2
2026-01-14,1250,1950,10,44,69.6
2026-01-15,1100,1800,9,40,70.0
2026-01-16,980,1650,8,36,70.3
2026-01-17,850,1500,6,32,70.7
2026-01-18,720,1350,5,28,71.0
2026-01-19,650,1200,4,25,71.4
2026-01-20,580,1100,3,22,71.8
2026-01-21,520,980,3,20,72.1
2026-01-22,480,890,2,18,72.5
2026-01-23,430,810,2,16,72.8
2026-01-24,390,750,1,15,73.2
2026-01-25,350,680,1,13,73.5`
  },

  // ==================== MACHINE LEARNING DATASETS ====================
  {
    id: "ml-diabetes",
    name: "Diabetes Dataset",
    module: "Machine Learning Basics",
    difficulty: "Intermediate",
    description: "Diagnostic medical indicators (glucose, insulin, BMI, age) to predict diabetes onset using classification models.",
    rowsCount: 25,
    colsCount: 8,
    recommendedLessons: ["Feature Scaling in Machine Learning", "Confusion Matrix & ROC-AUC"],
    suggestedConcept: "mean",
    suggestedOperation: "summary_statistics",
    csvText: `Pregnancies,Glucose,BloodPressure,SkinThickness,Insulin,BMI,DiabetesPedigree,Outcome
6,148,72,35,0,33.6,0.627,1
1,85,66,29,0,26.6,0.351,0
8,183,64,0,0,23.3,0.672,1
1,89,66,23,94,28.1,0.167,0
0,137,40,35,168,43.1,2.288,1
5,116,74,0,0,25.6,0.201,0
3,78,50,32,88,31.0,0.248,1
10,115,0,0,0,35.3,0.134,0
2,197,70,45,543,30.5,0.158,1
8,125,96,0,0,0.0,0.232,0
4,110,92,0,0,37.6,0.191,0
10,168,74,0,0,38.0,0.537,1
10,139,80,0,0,27.1,1.441,0
1,189,60,23,846,30.1,0.398,1
5,166,72,19,175,25.8,0.587,1
7,100,0,0,0,30.0,0.484,1
0,118,84,47,230,45.8,0.551,1
7,107,74,0,0,29.6,0.254,1
1,103,30,38,83,43.3,0.183,0
1,115,70,30,96,34.6,0.529,1
3,126,88,41,235,39.3,0.704,0
8,99,84,0,0,35.4,0.388,0
7,196,90,0,0,39.8,0.451,1
9,119,80,35,0,29.0,0.263,0
11,143,94,33,146,36.6,0.254,1`
  },
  {
    id: "ml-wine-quality",
    name: "Wine Quality Dataset",
    module: "Machine Learning Basics",
    difficulty: "Intermediate",
    description: "Physicochemical properties of wine samples (fixed acidity, volatile acidity, citric acid, pH, alcohol) for quality rating prediction.",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["Linear Regression & MSE/RMSE", "Hyperparameter Tuning"],
    suggestedConcept: "variance",
    suggestedOperation: "summary_statistics",
    csvText: `fixed_acidity,volatile_acidity,citric_acid,residual_sugar,pH,alcohol,quality
7.4,0.70,0.00,1.9,3.51,9.4,5
7.8,0.88,0.00,2.6,3.20,9.8,5
7.8,0.76,0.04,2.3,3.26,9.8,5
11.2,0.28,0.56,1.9,3.16,9.8,6
7.4,0.70,0.00,1.9,3.51,9.4,5
7.4,0.66,0.00,1.8,3.51,9.4,5
7.9,0.60,0.06,1.6,3.30,9.4,5
7.3,0.65,0.00,1.2,3.39,10.0,7
7.8,0.58,0.02,2.0,3.36,9.5,7
7.5,0.50,0.36,6.1,3.35,10.5,5
6.7,0.58,0.08,1.8,3.30,9.7,5
7.5,0.50,0.36,6.1,3.35,10.5,5
5.6,0.615,0.00,1.6,3.58,9.9,5
7.8,0.61,0.29,1.6,3.26,9.1,5
8.9,0.62,0.18,3.8,3.16,10.5,5
8.9,0.62,0.19,3.9,3.17,10.5,5
8.5,0.28,0.56,1.8,3.30,10.5,7
8.1,0.56,0.28,1.7,3.11,9.3,5
7.4,0.59,0.08,4.4,3.38,9.0,6
7.9,0.32,0.51,1.8,3.04,10.8,6
8.9,0.22,0.48,1.8,3.39,9.4,6
7.6,0.39,0.31,2.3,3.52,9.0,5
7.9,0.43,0.21,1.6,3.17,9.5,5
8.5,0.49,0.11,2.3,3.17,9.2,5
6.9,0.40,0.14,2.4,3.43,9.7,6`
  },
  {
    id: "ml-house-prices",
    name: "House Prices",
    module: "Machine Learning Basics",
    difficulty: "Intermediate",
    description: "Continuous target regression dataset containing house square footage, bedrooms, age, and location score to predict property values.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Linear & Multiple Regression", "Overfitting & Regularization (Lasso/Ridge)"],
    suggestedConcept: "variance",
    suggestedOperation: "summary_statistics",
    csvText: `SqFt,Bedrooms,Bathrooms,YearBuilt,GarageCars,PriceUSD
1500,3,2,2010,2,320000
2200,4,2.5,2018,2,480000
1100,2,1,1998,1,210000
2800,4,3,2021,3,620000
1850,3,2,2014,2,390000
3100,5,3.5,2022,3,750000
1350,2,1.5,2005,1,260000
2050,4,2.5,2016,2,440000
1600,3,2,2008,2,310000
2500,4,3,2019,2,550000
1200,2,1,1992,1,220000
2900,5,3.5,2020,3,680000
1750,3,2,2012,2,360000
2400,4,2.5,2017,2,510000
1400,3,1.5,2002,1,280000
3300,5,4,2023,3,820000
1950,3,2,2015,2,410000
2150,4,2.5,2013,2,460000
1050,2,1,1988,1,195000
2700,4,3,2018,3,600000
1650,3,2,2009,2,330000
2300,4,2.5,2017,2,490000
1300,2,1.5,2004,1,250000
3000,5,3.5,2021,3,720000
1800,3,2,2013,2,370000`
  },
  {
    id: "ml-breast-cancer",
    name: "Breast Cancer Dataset",
    module: "Machine Learning Basics",
    difficulty: "Advanced",
    description: "High-dimensional cellular feature dataset for binary diagnostic classification (Malignant vs Benign tumor prediction).",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["Dimensionality Reduction & PCA", "Cross-Validation Strategies"],
    suggestedConcept: "std_dev",
    suggestedOperation: "summary_statistics",
    csvText: `radius_mean,texture_mean,perimeter_mean,area_mean,smoothness_mean,compactness_mean,diagnosis
17.99,10.38,122.80,1001.0,0.11840,0.27760,M
20.57,17.77,132.90,1326.0,0.08474,0.07864,M
19.69,21.25,130.00,1203.0,0.10960,0.15990,M
11.42,20.38,77.58,386.1,0.14250,0.28390,M
20.29,14.34,135.10,1297.0,0.10030,0.13280,M
12.45,15.70,82.57,477.1,0.12780,0.17000,M
18.25,19.98,119.60,1040.0,0.09463,0.10900,M
13.71,20.83,90.20,577.9,0.11890,0.19390,M
13.00,21.82,87.50,519.8,0.12730,0.19320,M
12.46,24.04,83.97,475.9,0.11860,0.23960,M
16.02,23.24,102.70,797.8,0.08206,0.06669,M
15.78,17.89,103.60,781.0,0.09710,0.12920,M
19.17,24.80,132.40,1123.0,0.09740,0.24580,M
15.85,23.95,103.70,782.7,0.08401,0.10020,M
13.73,22.61,93.60,578.3,0.11310,0.22930,M
14.54,27.54,96.73,658.8,0.11390,0.15950,M
14.68,20.13,94.74,684.5,0.09867,0.07200,M
16.13,20.68,108.10,798.8,0.11700,0.20220,M
19.81,22.15,130.00,1260.0,0.09831,0.10270,M
13.54,14.36,87.46,566.3,0.09779,0.08129,B
13.08,15.71,85.63,520.0,0.10750,0.12700,B
9.504,12.44,60.34,273.9,0.10240,0.06492,B
15.34,14.26,102.50,704.4,0.10730,0.21350,B
13.05,13.84,85.98,516.4,0.09151,0.08556,B
13.85,17.21,88.77,597.5,0.10680,0.12690,B`
  },
  {
    id: "ml-mall-customers",
    name: "Mall Customers Dataset",
    module: "Machine Learning Basics",
    difficulty: "Advanced",
    description: "Unsupervised learning dataset containing customer demographic details, annual income, and spending score for K-Means clustering.",
    rowsCount: 25,
    colsCount: 5,
    recommendedLessons: ["Unsupervised Learning & K-Means Clustering", "Elbow Method & Silhouette Score"],
    suggestedConcept: "scatter_plot",
    suggestedOperation: "summary_statistics",
    csvText: `CustomerID,Gender,Age,Annual_Income_K,Spending_Score_1_100
CUST-001,Male,19,15,39
CUST-002,Male,21,15,81
CUST-003,Female,20,16,6
CUST-004,Female,23,16,77
CUST-005,Female,31,17,40
CUST-006,Female,22,17,76
CUST-007,Female,35,18,6
CUST-008,Female,23,18,94
CUST-009,Male,64,19,3
CUST-010,Female,30,19,72
CUST-011,Male,67,19,14
CUST-012,Female,35,19,99
CUST-013,Female,58,20,15
CUST-014,Female,24,20,77
CUST-015,Male,37,20,13
CUST-016,Male,22,20,79
CUST-017,Female,35,21,35
CUST-018,Male,20,21,66
CUST-019,Male,52,23,29
CUST-020,Female,35,23,98
CUST-021,Male,35,24,35
CUST-022,Male,25,24,73
CUST-023,Female,46,25,5
CUST-024,Male,31,25,73
CUST-025,Female,54,28,14`
  },
  {
    id: "ml-customer-churn",
    name: "Customer Churn Dataset",
    module: "Machine Learning Basics",
    difficulty: "Advanced",
    description: "Telecom subscription dataset with tenure, contract type, payment method, and monthly charges to predict customer churn probability.",
    rowsCount: 25,
    colsCount: 7,
    recommendedLessons: ["XGBoost & Gradient Boosting", "Imbalanced Classification Handling"],
    suggestedConcept: "filtering",
    suggestedOperation: "summary_statistics",
    csvText: `CustomerID,Gender,Tenure_Months,ContractType,MonthlyCharges,TotalCharges,Churn
7590-WBK,Female,1,Month-to-month,29.85,29.85,No
5575-GNV,Male,34,One year,56.95,1889.50,No
3668-QVR,Male,2,Month-to-month,53.85,108.15,Yes
7795-CFG,Male,45,One year,42.30,1840.75,No
9237-HQV,Female,2,Month-to-month,70.70,151.65,Yes
9305-CDX,Female,8,Month-to-month,99.65,820.50,Yes
1452-KTV,Male,22,Month-to-month,89.10,1949.40,No
6713-OKC,Female,10,Month-to-month,29.75,301.90,No
7892-PO5,Male,28,One year,104.80,3046.05,Yes
6388-TAB,Male,62,Two year,56.15,3487.95,No
9763-GRE,Female,13,Month-to-month,49.95,587.45,No
7469-LKJ,Male,16,Month-to-month,18.95,325.00,No
8091-TTW,Female,58,Two year,100.35,5681.10,No
0280-XKC,Male,49,One year,103.70,5071.05,Yes
5129-JLB,Male,25,Month-to-month,105.50,2686.05,No
3655-SNK,Female,69,Two year,113.25,7895.15,No
8191-XTM,Female,52,One year,20.65,1022.95,No
9959-WML,Male,71,Two year,106.70,7382.25,No
1024-KOW,Male,12,Month-to-month,65.20,780.50,Yes
8800-ZKT,Female,3,Month-to-month,75.40,225.10,Yes
4183-MYB,Female,48,One year,85.10,4080.20,No
2843-CQW,Male,24,Month-to-month,95.50,2290.00,Yes
7203-SDF,Female,36,One year,59.80,2150.00,No
1902-XCV,Male,6,Month-to-month,45.20,270.00,No
8821-XVB,Female,60,Two year,115.80,6950.00,No`
  },

  // ==================== SQL DATASET ====================
  {
    id: "sql-ecommerce-store",
    name: "E-commerce Store Dataset",
    module: "SQL",
    difficulty: "Beginner",
    description: "Relational customer, order, and product table structure for practicing SELECT queries, WHERE filters, GROUP BY aggregations, and JOIN statements.",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["SQL SELECT & Filtering", "SQL Table JOINs & Relationships"],
    suggestedConcept: "filtering",
    suggestedOperation: "summary_statistics",
    csvText: `order_id,customer_name,country,order_date,status,amount
1001,Alice Smith,USA,2026-06-01,Completed,145.00
1002,Bob Jones,Canada,2026-06-02,Pending,89.50
1003,Charlie Brown,UK,2026-06-03,Completed,320.00
1004,Diana Prince,Germany,2026-06-04,Shipped,210.75
1005,Evan Wright,USA,2026-06-05,Completed,450.00
1006,Fiona Gallagher,Ireland,2026-06-06,Cancelled,65.00
1007,George Clark,Australia,2026-06-07,Completed,780.00
1008,Hannah Abbott,USA,2026-06-08,Shipped,125.40
1009,Ian Malcolm,USA,2026-06-09,Completed,990.00
1010,Julia Roberts,France,2026-06-10,Pending,310.00
1011,Kevin Bacon,USA,2026-06-11,Completed,180.25
1012,Laura Croft,UK,2026-06-12,Shipped,540.00
1013,Michael Scott,USA,2026-06-13,Completed,820.00
1014,Nina Nina,Spain,2026-06-14,Cancelled,95.00
1015,Oscar Martinez,USA,2026-06-15,Completed,275.50
1016,Pam Beesly,USA,2026-06-16,Completed,130.00
1017,Quentin T,USA,2026-06-17,Shipped,890.00
1018,Rachel Green,Canada,2026-06-18,Pending,210.00
1019,Steve Rogers,USA,2026-06-19,Completed,1500.00
1020,Tony Stark,USA,2026-06-20,Completed,3500.00
1021,Bruce Wayne,USA,2026-06-21,Completed,2800.00
1022,Clark Kent,USA,2026-06-22,Shipped,120.00
1023,Peter Parker,USA,2026-06-23,Pending,45.00
1024,Wanda Maximoff,Sokovia,2026-06-24,Completed,670.00
1025,Stephen Strange,USA,2026-06-25,Completed,1200.00`
  },

  // ==================== DATA ANALYSIS DATASET ====================
  {
    id: "data-analysis-cohort",
    name: "App Cohort Retention Dataset",
    module: "Data Analysis",
    difficulty: "Intermediate",
    description: "User signup cohorts and monthly active engagement records for calculating retention funnels, churn rates, and Customer Lifetime Value (LTV).",
    rowsCount: 25,
    colsCount: 6,
    recommendedLessons: ["Exploratory Data Analysis (EDA)", "Cohort Analysis & Customer Lifetime Value"],
    suggestedConcept: "groupby",
    suggestedOperation: "summary_statistics",
    csvText: `Cohort_Month,User_Count,Month_1_Ret_Pct,Month_3_Ret_Pct,Month_6_Ret_Pct,Avg_LTV_USD
2026-01,1500,85.2,62.4,48.1,124.50
2026-02,1620,86.0,64.1,49.5,128.00
2026-03,1750,84.8,61.8,47.2,122.10
2026-04,1890,87.1,65.2,51.0,132.40
2026-05,2100,88.5,67.0,52.8,138.90
2026-06,2250,89.0,68.2,54.0,142.00
2026-01,1420,83.0,60.0,46.0,118.00
2026-02,1580,85.0,63.0,48.0,125.00
2026-03,1700,84.0,61.0,46.5,120.50
2026-04,1820,86.5,64.5,50.0,130.00
2026-05,2050,88.0,66.5,52.0,136.00
2026-06,2200,88.8,67.8,53.5,140.50
2026-01,1350,82.5,59.0,45.0,115.00
2026-02,1500,84.5,62.0,47.5,122.00
2026-03,1650,83.5,60.5,45.8,119.00
2026-04,1780,86.0,63.8,49.2,128.50
2026-05,1980,87.5,65.8,51.2,134.00
2026-06,2150,88.2,67.0,52.8,139.00
2026-01,1280,81.0,58.0,44.0,110.00
2026-02,1450,83.5,61.0,46.2,119.50
2026-03,1600,82.8,59.5,45.0,117.00
2026-04,1720,85.2,62.8,48.5,126.00
2026-05,1900,86.8,64.9,50.2,131.50
2026-06,2080,87.8,66.2,51.8,136.80
2026-01,1200,80.0,56.5,43.0,105.00`
  }
];
