import { Lesson } from "../types/lessonTypes";

export const numpyLessons: Lesson[] = [
  {
    id: "numpy_intro",
    title: "1. Introduction to NumPy",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "NumPy, short for Numerical Python, is the core library for mathematical and scientific computing in Python. Standard Python lists can become slow when handling thousands of numbers, but NumPy provides fast, memory-efficient arrays that speed up calculations. In this lesson, you will learn what NumPy is, how to create your first array, and why it forms the backbone of data science.",
    visualType: "numpy",
    visualDescription: "Contiguous Memory Layout comparison between Python List objects and contiguous C-aligned NumPy ndarrays.",
    exampleCode: `import numpy as np\n\n# Create a 1D NumPy array\narr = np.array([10, 20, 30, 40, 50])\nprint("Array:", arr)\nprint("Type:", type(arr))\nprint("Data type:", arr.dtype)`,
    tryItYourselfPrompt: "Import numpy as np and convert list [1, 2, 3, 4, 5] into a NumPy array 'arr'.",
    tryItYourselfStarter: `import numpy as np\nlist_data = [1, 2, 3, 4, 5]\narr = np.array(list_data)\nprint(arr)`,
    tryItYourselfAssertion: "assert isinstance(arr, np.ndarray) and len(arr) == 5, 'Create NumPy array arr correctly!'",
    quickCheckQuestions: [
      {
        question: "What is the primary data structure provided by NumPy?",
        options: ["DataFrame", "ndarray", "Series", "ArrayList"],
        correctIdx: 1,
        explanation: "`ndarray` (N-dimensional array) is the core high-performance structure in NumPy."
      }
    ],
    keyTakeaways: [
      "NumPy ndarrays store homogeneous data in contiguous memory blocks.",
      "Vectorized operations run in compiled C speed, up to 50x faster than standard Python loops."
    ],
    mentorQuestion: "Why does contiguous memory allocation in NumPy arrays make numerical calculations much faster than standard Python lists?"
  },
  {
    id: "numpy_arrays",
    title: "2. NumPy Arrays",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "NumPy arrays are grids of values of the same data type that can represent vectors, tables, or multi-dimensional grids. Creating arrays quickly from scratch is essential when simulating data, setting up test matrices, or initializing machine learning models. In this lesson, you will learn how to create arrays using functions like np.zeros, np.ones, np.arange, and np.linspace.",
    visualType: "numpy",
    visualDescription: "Array Constructor grid visualizer showing 1D, 2D, zeros, ones, and ranges.",
    exampleCode: `import numpy as np\n\nzeros_arr = np.zeros((2, 3))\nones_arr = np.ones((3, 3))\nrange_arr = np.arange(0, 10, 2)\nlinspace_arr = np.linspace(0, 1, 5)\n\nprint("Zeros:\\n", zeros_arr)\nprint("Range:", range_arr)`,
    tryItYourselfPrompt: "Create an array of numbers from 0 to 18 with step 2 using np.arange(), saving in 'even_arr'.",
    tryItYourselfStarter: `import numpy as np\neven_arr = np.arange(0, 20, 2)\nprint(even_arr)`,
    tryItYourselfAssertion: "assert isinstance(even_arr, np.ndarray) and len(even_arr) == 10, 'Check even_arr creation!'",
    quickCheckQuestions: [
      {
        question: "Which function generates 5 evenly spaced numbers between 0 and 1?",
        options: ["np.arange(0, 1, 5)", "np.linspace(0, 1, 5)", "np.ones(5)", "np.random(5)"],
        correctIdx: 1,
        explanation: "`np.linspace(start, stop, num)` generates evenly spaced numbers over a specified interval."
      }
    ],
    keyTakeaways: [
      "`np.zeros()` and `np.ones()` preallocate memory for matrices.",
      "`np.arange()` creates sequences with fixed step sizes; `np.linspace()` creates fixed counts."
    ],
    mentorQuestion: "When preparing data for machine learning models, when would you preallocate a matrix with `np.zeros()`?"
  },
  {
    id: "numpy_indexing",
    title: "3. Array Indexing & Slicing",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Array indexing and slicing allow you to access specific items or extract smaller subsets from 1D and 2D arrays. When analyzing datasets, you will often need to pick specific rows of observations or isolate individual feature columns. In this lesson, you will learn how to use row and column indices to select and slice array data with precision.",
    visualType: "numpy",
    visualDescription: "2D Matrix Grid slice highlighter picking sub-matrices.",
    exampleCode: `import numpy as np\n\nmatrix = np.array([\n    [10, 20, 30],\n    [40, 50, 60],\n    [70, 80, 90]\n])\n\nprint("Element at row 1, col 2:", matrix[1, 2]) # 60\nprint("First 2 rows, cols 1-2:\\n", matrix[:2, 1:])`,
    tryItYourselfPrompt: "Given matrix = np.array([[1, 2], [3, 4]]), extract element at row 1, col 0 into 'val'.",
    tryItYourselfStarter: `import numpy as np\nmatrix = np.array([[1, 2], [3, 4]])\nval = matrix[1, 0]\nprint(val)`,
    tryItYourselfAssertion: "assert val == 3, 'val should equal 3!'",
    quickCheckQuestions: [
      {
        question: "How do you select row index 0 and column index 1 from a 2D NumPy array `arr`?",
        options: ["arr[0][1]", "arr[0, 1]", "Both arr[0][1] and arr[0, 1]", "arr(0, 1)"],
        correctIdx: 2,
        explanation: "NumPy supports comma notation `arr[0, 1]` as well as standard double brackets `arr[0][1]`."
      }
    ],
    keyTakeaways: [
      "NumPy slicing uses `[start:stop:step]` along each axis.",
      "Modifying array slices modifies the original array (views, not copies)."
    ],
    mentorQuestion: "How does NumPy's memory view slicing differ from Python list slicing where a copy is created?"
  },
  {
    id: "numpy_shapes",
    title: "4. Array Shapes & Dimensions",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "The shape and dimension of an array describe how many axes it has and how many elements exist along each axis. Keeping track of shapes is critical because mismatching dimensions is one of the most common errors in data processing and machine learning. In this lesson, you will learn how to inspect an array's shape, dimension count, size, and underlying data type.",
    visualType: "numpy",
    visualDescription: "Dimension Inspector showing 1D vector (N,), 2D matrix (M, N), and 3D tensor (P, M, N).",
    exampleCode: `import numpy as np\n\ngrid = np.array([\n    [1, 2, 3, 4],\n    [5, 6, 7, 8]\n])\n\nprint("Shape:", grid.shape)  # (2, 4)\nprint("Dimensions:", grid.ndim) # 2\nprint("Total Size:", grid.size) # 8\nprint("Data Type:", grid.dtype) # int64`,
    tryItYourselfPrompt: "Create a 2D array with 3 rows and 2 columns using np.zeros((3, 2)) and store its shape in 'shape_tuple'.",
    tryItYourselfStarter: `import numpy as np\narr = np.zeros((3, 2))\nshape_tuple = arr.shape\nprint("Shape:", shape_tuple)`,
    tryItYourselfAssertion: "assert shape_tuple == (3, 2), 'shape_tuple should equal (3, 2)!'",
    quickCheckQuestions: [
      {
        question: "What attribute returns the total number of elements in a NumPy array?",
        options: ["length", "size", "count", "shape"],
        correctIdx: 1,
        explanation: "`.size` returns the total number of elements across all dimensions."
      }
    ],
    keyTakeaways: [
      "Shape is represented as a tuple `(rows, columns)` for 2D matrices.",
      "Check array shape before performing matrix multiplication or feeding models."
    ],
    mentorQuestion: "Why is shape mismatch one of the most common errors when training neural networks and machine learning models?"
  },
  {
    id: "numpy_reshaping",
    title: "5. Reshaping Arrays",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Reshaping allows you to rearrange array elements into new row and column layouts without changing the underlying data. Machine learning algorithms often require input features in specific 2D matrix formats rather than flat 1D lists. In this lesson, you will learn how to use reshape, flatten, and ravel to reconfigure arrays smoothly.",
    visualType: "numpy",
    visualDescription: "Matrix Morphing animation reshaping a 1D vector of 12 elements into 3x4 and 2x6 matrices.",
    exampleCode: `import numpy as np\n\nvec = np.arange(12) # 12 elements\nmat_3x4 = vec.reshape(3, 4)\nmat_2x6 = vec.reshape(2, 6)\n\nprint("3x4 Matrix:\\n", mat_3x4)\nprint("Flattened:", mat_3x4.ravel())`,
    tryItYourselfPrompt: "Reshape a 1D array np.arange(6) into a (2, 3) matrix named 'mat_2x3'.",
    tryItYourselfStarter: `import numpy as np\nvec = np.arange(6)\nmat_2x3 = vec.reshape(2, 3)\nprint(mat_2x3)`,
    tryItYourselfAssertion: "assert mat_2x3.shape == (2, 3), 'mat_2x3 shape should be (2, 3)!'",
    quickCheckQuestions: [
      {
        question: "Can an array of size 10 be reshaped into shape (3, 4)?",
        options: ["Yes, extra spaces are filled with zeros", "No, total size must equal new shape dimensions product (3 * 4 = 12 != 10)", "Yes, it truncates elements"],
        correctIdx: 1,
        explanation: "Reshaping requires the total element count to remain exactly identical."
      }
    ],
    keyTakeaways: [
      "Total element count must remain identical when reshaping.",
      "Use `-1` in `reshape()` to automatically calculate one missing dimension."
    ],
    mentorQuestion: "How does `reshape(1, -1)` prepare a 1D sample vector into a 2D row matrix required by Scikit-Learn estimators?"
  },
  {
    id: "numpy_broadcasting",
    title: "6. Array Arithmetic & Broadcasting",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Broadcasting is a powerful NumPy feature that allows arithmetic operations between arrays of different shapes without manually copying data. For example, you can add a single number to every row of a table or multiply an entire matrix by a scaling factor in one line. In this lesson, you will learn how broadcasting rules work and how they simplify data transformations.",
    visualType: "numpy",
    visualDescription: "Broadcasting visualizer stretching a 1D scalar or row vector across a 2D matrix grid.",
    exampleCode: `import numpy as np\n\nmatrix = np.array([[10, 20], [30, 40]])\nscalar = 5\n\n# Scalar broadcasting\nresult = matrix * scalar\nprint("Matrix * 5:\\n", result)`,
    tryItYourselfPrompt: "Multiply a 2x2 matrix np.ones((2, 2)) by scalar 10 and add 5, storing in 'scaled_matrix'.",
    tryItYourselfStarter: `import numpy as np\nscaled_matrix = (np.ones((2, 2)) * 10) + 5\nprint(scaled_matrix)`,
    tryItYourselfAssertion: "assert np.array_equal(scaled_matrix, np.full((2, 2), 15)), 'scaled_matrix should contain all 15s!'",
    quickCheckQuestions: [
      {
        question: "What does broadcasting do when adding a scalar to a 2D array?",
        options: ["Throws an error", "Extends the scalar logically across all array elements without memory duplication", "Converts the array to a scalar"],
        correctIdx: 1,
        explanation: "Broadcasting virtually stretches the smaller shape across the larger array for element-wise operations."
      }
    ],
    keyTakeaways: [
      "Element-wise math is vectorization.",
      "Broadcasting eliminates manual looping over rows and columns."
    ],
    mentorQuestion: "How does broadcasting enable zero-centered feature scaling when subtracting mean values across 10,000 data rows?"
  },
  {
    id: "numpy_aggregations",
    title: "7. Aggregation Functions",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Aggregation functions calculate summary statistics across an entire array or along specific rows and columns. In data analysis, you will constantly compute averages, totals, minimums, maximums, and standard deviations to summarize measurements. In this lesson, you will learn how to use aggregation functions and specify axes to summarize data efficiently.",
    visualType: "numpy",
    visualDescription: "Axis Reduction diagram showing axis=0 column aggregation vs axis=1 row aggregation.",
    exampleCode: `import numpy as np\n\ndata = np.array([\n    [10, 20, 30],\n    [40, 50, 60]\n])\n\nprint("Overall Mean:", np.mean(data))\nprint("Column Means (axis=0):", np.mean(data, axis=0))\nprint("Row Sums (axis=1):", np.sum(data, axis=1))`,
    tryItYourselfPrompt: "Compute column means (axis=0) for np.array([[1, 2], [3, 4]]) into 'col_means'.",
    tryItYourselfStarter: `import numpy as np\ndata = np.array([[1, 2], [3, 4]])\ncol_means = np.mean(data, axis=0)\nprint(col_means)`,
    tryItYourselfAssertion: "assert np.array_equal(col_means, np.array([2.0, 3.0])), 'col_means should be [2.0, 3.0]!'",
    quickCheckQuestions: [
      {
        question: "In a 2D array, which axis parameter calculates column-wise averages?",
        options: ["axis=0", "axis=1", "axis=2", "axis=-1"],
        correctIdx: 0,
        explanation: "`axis=0` operates vertically down columns."
      }
    ],
    keyTakeaways: [
      "`axis=0` aggregates down columns; `axis=1` aggregates across rows.",
      "NumPy statistics are significantly faster than native Python loops."
    ],
    mentorQuestion: "Why is computing feature standard deviation along axis=0 crucial during standardized z-score data normalization?"
  },
  {
    id: "numpy_random",
    title: "8. Random Numbers",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "The NumPy random module enables you to generate random numbers, simulate real-world events, and sample data points. In data science, random generation is used to create test datasets, initialize model weights, and split data into training and testing sets. In this lesson, you will learn how to generate random numbers and use random seeds to keep your results reproducible.",
    visualType: "numpy",
    visualDescription: "Histogram distribution generator comparing uniform vs Gaussian normal bell curves.",
    exampleCode: `import numpy as np\n\nnp.random.seed(42) # Reproducibility seed\nuniform_data = np.random.rand(5)          # [0.0, 1.0)\nnormal_data = np.random.randn(5)         # Mean 0, Std 1\nrandom_ints = np.random.randint(1, 100, 5)\n\nprint("Random Integers:", random_ints)`,
    tryItYourselfPrompt: "Set np.random.seed(42) and generate 5 random integers between 1 and 10 into 'rand_arr'.",
    tryItYourselfStarter: `import numpy as np\nnp.random.seed(42)\nrand_arr = np.random.randint(1, 10, 5)\nprint(rand_arr)`,
    tryItYourselfAssertion: "assert len(rand_arr) == 5, 'rand_arr should contain 5 elements!'",
    quickCheckQuestions: [
      {
        question: "Why should you set `np.random.seed()` in data science scripts?",
        options: ["To speed up generation", "To ensure reproducible results across identical script runs", "To increase randomness entropy"],
        correctIdx: 1,
        explanation: "Setting a random seed ensures pseudorandom operations produce identical outputs every run."
      }
    ],
    keyTakeaways: [
      "`np.random.seed()` creates reproducible experiments.",
      "`np.random.randn()` samples from a standard normal distribution."
    ],
    mentorQuestion: "In machine learning model evaluation, why is seed setting mandatory when splitting train and test sets?"
  },
  {
    id: "numpy_masking",
    title: "9. Boolean Masking",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Boolean masking allows you to filter and extract array elements that satisfy specific logical conditions. Instead of writing slow for-loops to search through rows, masking lets you filter thousands of values in an instant using simple comparison expressions. In this lesson, you will learn how to create boolean masks and filter data based on single or multiple conditions.",
    visualType: "numpy",
    visualDescription: "Boolean Filter Grid showing True elements passing through mask filter.",
    exampleCode: `import numpy as np\n\nscores = np.array([45, 88, 92, 59, 76, 95])\nmask = scores >= 60\npassing_scores = scores[mask]\n\nprint("Boolean Mask:", mask)\nprint("Filtered Passing Scores:", passing_scores)`,
    tryItYourselfPrompt: "Filter elements strictly greater than 50 from arr = np.array([20, 60, 30, 80, 50]) into 'high_vals'.",
    tryItYourselfStarter: `import numpy as np\narr = np.array([20, 60, 30, 80, 50])\nhigh_vals = arr[arr > 50]\nprint(high_vals)`,
    tryItYourselfAssertion: "assert np.array_equal(high_vals, np.array([60, 80])), 'high_vals should contain [60, 80]!'",
    quickCheckQuestions: [
      {
        question: "What does `arr > 0` evaluate to when `arr` is a NumPy array?",
        options: ["A single boolean True/False", "A boolean array of identical shape with True for matching elements", "A filtered subarray"],
        correctIdx: 1,
        explanation: "Comparison operators generate an element-wise boolean array mask."
      }
    ],
    keyTakeaways: [
      "Boolean masks evaluate element-wise conditional expressions.",
      "Use `&` (AND) and `|` (OR) bitwise operators for multiple array conditions."
    ],
    mentorQuestion: "How does boolean masking replace complex nested `if`/`for` loops when scrubbing outlier entries?"
  },
  {
    id: "numpy_challenge",
    title: "10. NumPy Mini Challenge",
    group: "Data Science",
    category: "Data Science",
    topicName: "NumPy",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Put your numerical computing skills to the test with an end-to-end data normalization challenge. You will work with simulated sensor readings to center data around a zero mean and scale it by standard deviation. In this mini challenge, you will combine array aggregations, broadcasting arithmetic, and statistical formulas to clean a realistic dataset.",
    visualType: "numpy",
    visualDescription: "Sensor Reading Normalization Matrix pipeline.",
    exampleCode: `import numpy as np\n\nnp.random.seed(10)\nsensor_data = np.random.randint(50, 150, (4, 3)).astype(float)\n\nmeans = np.mean(sensor_data, axis=0)\nstds = np.std(sensor_data, axis=0)\n\nnormalized = (sensor_data - means) / stds\nprint("Normalized Data (Mean ~0, Std ~1):\\n", np.round(normalized, 2))`,
    tryItYourselfPrompt: "Given matrix arr = np.array([[10, 20], [30, 40]]), compute mean of each column and subtract column means into 'centered_matrix'.",
    tryItYourselfStarter: `import numpy as np\narr = np.array([[10, 20], [30, 40]], dtype=float)\ncol_means = np.mean(arr, axis=0)\ncentered_matrix = arr - col_means\nprint(centered_matrix)`,
    tryItYourselfAssertion: "assert np.array_equal(centered_matrix, np.array([[-10.0, -10.0], [10.0, 10.0]])), 'Check centered_matrix calculation!'",
    quickCheckQuestions: [
      {
        question: "Why do we divide by standard deviation during Z-score data standardization?",
        options: ["To shift mean to 10", "To scale feature variance so standard deviation equals 1", "To convert data to integers"],
        correctIdx: 1,
        explanation: "Dividing by standard deviation rescales feature variance to 1.0."
      }
    ],
    keyTakeaways: [
      "Combining aggregations, broadcasting, and elementwise math provides full data standardization capabilities.",
      "Z-score normalization is essential for distance-sensitive algorithms."
    ],
    mentorQuestion: "What happens to Z-score normalization if a feature column has zero variance (standard deviation = 0)?"
  }
];
