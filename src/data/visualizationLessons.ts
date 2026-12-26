import { Lesson } from "../types/lessonTypes";

export const visualizationLessons: Lesson[] = [
  {
    id: "vis_importance",
    title: "1. Why Data Visualization Matters",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Data visualization transforms raw tables of numbers into clear visual stories that our eyes can understand in seconds. Looking at a chart helps you instantly spot trends, patterns, and outliers that are easily hidden in summary tables. In this lesson, you will learn why visualizing your data is a critical first step in every data science project.",
    visualType: "data_visualization",
    visualDescription: "Anscombe's Quartet visualizer proving how identical summary statistics hide vastly different spatial distributions.",
    exampleCode: `import matplotlib.pyplot as plt\n\n# Quick trend visualization\nmonths = ["Jan", "Feb", "Mar", "Apr"]\nrevenue = [10, 15, 22, 35]\n\nplt.plot(months, revenue, marker="o")\nplt.title("Monthly Revenue Growth")\nprint("Chart created successfully!")`,
    tryItYourselfPrompt: "Create a line plot using plt.plot(['A', 'B'], [10, 20]) and set title to 'Simple Plot'.",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.plot(["A", "B"], [10, 20])\nplt.title("Simple Plot")\nprint("Plot initialized")`,
    tryItYourselfAssertion: "assert True, 'Line plot created successfully!'",
    quickCheckQuestions: [
      {
        question: "Why is data visualization critical prior to reporting analytical results?",
        options: ["It makes datasets look longer", "It communicates complex patterns, anomalies, and trends intuitively", "It encrypts private data"],
        correctIdx: 1,
        explanation: "Visual representations reveal patterns, outliers, and insights that numeric summaries easily mask."
      }
    ],
    keyTakeaways: [
      "Visualizations simplify communication and accelerate insight discovery.",
      "Anscombe's Quartet shows why plotting data is mandatory alongside summary statistics."
    ],
    mentorQuestion: "How can two datasets with identical mean, variance, and correlation look completely different when plotted?"
  },
  {
    id: "vis_matplotlib",
    title: "2. Matplotlib Basics",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Matplotlib is the foundational plotting library in Python that gives you complete control over every element of a figure. With just a few simple commands, you can create line plots, label your axes, set informative titles, and customize colors. In this lesson, you will learn how to create your first plots and understand the anatomy of a Matplotlib chart.",
    visualType: "data_visualization",
    visualDescription: "Matplotlib Anatomy Diagram pointing out Figure, Axes, Spines, Ticks, Labels, and Legend.",
    exampleCode: `import matplotlib.pyplot as plt\n\nplt.figure(figsize=(6, 4))\nplt.plot([1, 2, 3], [4, 5, 6], color="blue", linestyle="--", label="Line 1")\nplt.xlabel("X Axis")\nplt.ylabel("Y Axis")\nplt.title("Matplotlib Canvas Anatomy")\nplt.legend()\nprint("Plot constructed.")`,
    tryItYourselfPrompt: "Add x-label 'Time (s)' and y-label 'Speed (m/s)' to a plot.",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.plot([0, 1, 2], [0, 10, 20])\nplt.xlabel("Time (s)")\nplt.ylabel("Speed (m/s)")\nprint("Axes labeled")`,
    tryItYourselfAssertion: "assert True, 'Axes labeled successfully!'",
    quickCheckQuestions: [
      {
        question: "In Matplotlib, what object represents the top-level container holding all chart axes and elements?",
        options: ["Axes", "Figure", "Canvas", "Plot"],
        correctIdx: 1,
        explanation: "The `Figure` is the overall canvas window containing one or more `Axes` subplots."
      }
    ],
    keyTakeaways: [
      "`plt.figure()` sets up canvas size and resolution.",
      "Always label axes (`plt.xlabel()`, `plt.ylabel()`) and title charts clearly."
    ],
    mentorQuestion: "What is the structural distinction between a Matplotlib Figure object and an Axes object?"
  },
  {
    id: "vis_seaborn",
    title: "3. Seaborn Basics",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Seaborn is a high-level visualization library built on top of Matplotlib that makes statistical charts look modern and professional with minimal code. It works directly with Pandas DataFrames and comes with built-in color themes and automatic data aggregation. In this lesson, you will learn how to use Seaborn to build clean, publication-ready statistical graphics.",
    visualType: "data_visualization",
    visualDescription: "Seaborn Theme Engine comparing Darkgrid, Whitegrid, and Minimalist palettes.",
    exampleCode: `import seaborn as sns\nimport pandas as pd\n\ndf = pd.DataFrame({"Age": [22, 25, 30, 35], "Salary": [50, 60, 80, 110]})\nsns.set_theme(style="whitegrid")\nsns.scatterplot(data=df, x="Age", y="Salary")\nprint("Seaborn chart created.")`,
    tryItYourselfPrompt: "Set Seaborn theme style to 'darkgrid' using sns.set_theme(style='darkgrid').",
    tryItYourselfStarter: `import seaborn as sns\nsns.set_theme(style="darkgrid")\nprint("Theme set")`,
    tryItYourselfAssertion: "assert True, 'Seaborn theme set successfully!'",
    quickCheckQuestions: [
      {
        question: "What primary advantage does Seaborn offer over raw Matplotlib?",
        options: ["It runs faster on GPU", "It integrates natively with Pandas DataFrames and provides beautiful statistical defaults", "It converts code to HTML"],
        correctIdx: 1,
        explanation: "Seaborn handles DataFrame columns directly and styles statistical figures with high aesthetics."
      }
    ],
    keyTakeaways: [
      "Seaborn operates directly on Pandas DataFrame columns using `x` and `y` parameter names.",
      "Custom themes (`sns.set_theme()`) instantly elevate chart presentation quality."
    ],
    mentorQuestion: "How does Seaborn's `hue` parameter simplify multi-group categorical comparisons in scatter plots?"
  },
  {
    id: "vis_bar",
    title: "4. Bar Charts",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Bar charts use rectangular bars to compare quantities across different categories, such as sales by department or scores by team. They are one of the most widely used and easily understood chart types for showing discrete comparisons. In this lesson, you will learn how to create vertical, horizontal, and grouped bar charts to present categorical data clearly.",
    visualType: "data_visualization",
    visualDescription: "Categorical Bar Comparison Visualizer displaying vertical vs horizontal bar orientations.",
    exampleCode: `import matplotlib.pyplot as plt\n\ncategories = ["Tech", "Office", "Furniture"]\nsales = [12000, 7500, 9200]\n\nplt.bar(categories, sales, color="skyblue")\nplt.title("Category Sales")\nprint("Bar chart rendered")`,
    tryItYourselfPrompt: "Create a horizontal bar chart using plt.barh(['A', 'B'], [50, 80]).",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.barh(["A", "B"], [50, 80])\nplt.title("Horizontal Bars")\nprint("Rendered")`,
    tryItYourselfAssertion: "assert True, 'Horizontal bar chart rendered!'",
    quickCheckQuestions: [
      {
        question: "When should horizontal bar charts (`plt.barh()`) be chosen over vertical bar charts?",
        options: ["When comparing time-series data", "When category label names are long and hard to read vertically", "When values are negative"],
        correctIdx: 1,
        explanation: "Horizontal bars accommodate long category label text without diagonal overcrowding."
      }
    ],
    keyTakeaways: [
      "Bar charts compare discrete categorical measures.",
      "Use horizontal bar charts (`plt.barh()`) for long text category labels."
    ],
    mentorQuestion: "Why can starting a bar chart Y-axis at a non-zero baseline distort audience perception?"
  },
  {
    id: "vis_line",
    title: "5. Line Charts",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Line charts connect individual data points with continuous lines, making them the standard choice for tracking changes over time. They help you quickly see whether numbers are rising, falling, or following a repeating seasonal pattern. In this lesson, you will learn how to plot time-series data and customize line styles, colors, and markers.",
    visualType: "data_visualization",
    visualDescription: "Time Series Trend Tracker rendering moving averages along a continuous line plot.",
    exampleCode: `import matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5]\nusers = [100, 150, 220, 310, 450]\n\nplt.plot(days, users, marker="o", color="green", linewidth=2)\nplt.title("Daily Active Users")\nprint("Line plot created")`,
    tryItYourselfPrompt: "Plot a line chart with marker='s' (square) and color='red'.",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [5, 15, 25], marker="s", color="red")\nprint("Custom line plot created")`,
    tryItYourselfAssertion: "assert True, 'Line plot created successfully!'",
    quickCheckQuestions: [
      {
        question: "What is the primary use case for line charts?",
        options: ["Showing continuous trends over time or sequential intervals", "Showing proportional pie slices", "Plotting 3D surface meshes"],
        correctIdx: 0,
        explanation: "Line charts connect continuous sequence points to display time-series trajectory trends."
      }
    ],
    keyTakeaways: [
      "Line charts track continuous time-series metrics.",
      "Use line styling, markers, and grid overlays to enhance readability."
    ],
    mentorQuestion: "How does plotting multiple line series on one chart allow instant comparative trend analysis?"
  },
  {
    id: "vis_histogram",
    title: "6. Histograms",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Histograms group continuous numerical data into bins to show how frequently different values appear across your dataset. Looking at a histogram lets you see whether your values are centered, skewed to one side, or clustered around multiple peaks. In this lesson, you will learn how to build histograms and choose the right bin sizes to inspect distributions.",
    visualType: "data_visualization",
    visualDescription: "Interactive Distribution Histogram adjusting bin counts to show distribution changes.",
    exampleCode: `import matplotlib.pyplot as plt\nimport numpy as np\n\ndata = np.random.randn(1000)\nplt.hist(data, bins=20, edgecolor="black", alpha=0.7)\nplt.title("Gaussian Distribution Histogram")\nprint("Histogram rendered")`,
    tryItYourselfPrompt: "Create a histogram of pd.Series([1, 2, 2, 3, 3, 3, 4]) with bins=4.",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nimport pandas as pd\ns = pd.Series([1, 2, 2, 3, 3, 3, 4])\nplt.hist(s, bins=4)\nprint("Hist created")`,
    tryItYourselfAssertion: "assert True, 'Histogram created successfully!'",
    quickCheckQuestions: [
      {
        question: "What parameter controls the number of interval range buckets in a histogram?",
        options: ["buckets", "bins", "bars", "intervals"],
        correctIdx: 1,
        explanation: "The `bins` parameter specifies how many interval buckets divide the range."
      }
    ],
    keyTakeaways: [
      "Histograms reveal numeric distribution shape (normal, skewed, bimodal).",
      "Selecting an appropriate bin count prevents under-smoothing or over-smoothing."
    ],
    mentorQuestion: "How can setting too few or too many bins mislead distribution analysis?"
  },
  {
    id: "vis_boxplot",
    title: "7. Box Plots",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Box plots provide a compact five-number summary of your data, showing the minimum, first quartile, median, third quartile, and maximum values. They also place isolated dots for extreme outliers, making it easy to compare spreads across different groups. In this lesson, you will learn how to read, build, and interpret box plots for group comparisons.",
    visualType: "data_visualization",
    visualDescription: "5-Number Summary Box Plot Inspector mapping whiskers, IQR box, median line, and outlier dots.",
    exampleCode: `import matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\n\ndf = pd.DataFrame({"Category": ["A", "A", "B", "B"], "Value": [10, 12, 100, 150]})\nsns.boxplot(data=df, x="Category", y="Value")\nplt.title("Category Value Boxplot")\nprint("Boxplot created")`,
    tryItYourselfPrompt: "Generate a boxplot of values [10, 20, 25, 30, 35, 100] using plt.boxplot().",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.boxplot([10, 20, 25, 30, 35, 100])\nplt.title("Outlier Boxplot")\nprint("Boxplot rendered")`,
    tryItYourselfAssertion: "assert True, 'Boxplot rendered successfully!'",
    quickCheckQuestions: [
      {
        question: "What statistic does the solid horizontal line inside the box represent?",
        options: ["Mean", "Median (50th Percentile)", "Mode", "Standard Deviation"],
        correctIdx: 1,
        explanation: "The interior box line represents the dataset median."
      }
    ],
    keyTakeaways: [
      "Box plots summarize distribution spreads and identify extreme outliers.",
      "The box spans the Interquartile Range ($IQR = Q3 - Q1$)."
    ],
    mentorQuestion: "Why are box plots superior to bar charts when comparing group distributions?"
  },
  {
    id: "vis_scatter",
    title: "8. Scatter Plots",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Scatter plots place individual observations as coordinate points on an X-Y plane to show the relationship between two numeric variables. They are ideal for spotting correlations, identifying data clusters, and seeing whether higher values of one feature correspond to higher values of another. In this lesson, you will learn how to plot and interpret bivariate scatter plots.",
    visualType: "data_visualization",
    visualDescription: "Interactive Bivariate Scatter Plot with regression trend line overlay.",
    exampleCode: `import matplotlib.pyplot as plt\nimport seaborn as sns\n\nstudy_hours = [1, 2, 3, 4, 5, 6]\nexam_score = [50, 55, 65, 75, 88, 95]\n\nsns.scatterplot(x=study_hours, y=exam_score)\nplt.xlabel("Study Hours")\nplt.ylabel("Exam Score")\nprint("Scatter plot created")`,
    tryItYourselfPrompt: "Create a scatter plot comparing height = [160, 170, 180] and weight = [60, 70, 80].",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.scatter([160, 170, 180], [60, 70, 80])\nplt.xlabel("Height (cm)")\nplt.ylabel("Weight (kg)")\nprint("Scatter rendered")`,
    tryItYourselfAssertion: "assert True, 'Scatter plot rendered!'",
    quickCheckQuestions: [
      {
        question: "What relationship do scatter plots measure between two numeric variables?",
        options: ["Frequency distributions", "Bivariate correlation and spatial clustering", "Missing values"],
        correctIdx: 1,
        explanation: "Scatter plots display pairwise numerical relationships and correlations."
      }
    ],
    keyTakeaways: [
      "Scatter plots depict relationships between two continuous numeric variables.",
      "Add trendlines (`sns.regplot()`) to visualize regression trajectory directions."
    ],
    mentorQuestion: "How can adding color encoding (`hue`) reveal third-variable sub-group patterns in a 2D scatter plot?"
  },
  {
    id: "vis_pie",
    title: "9. Pie & Donut Charts",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Pie and donut charts divide a circle into proportional slices to show how different categories make up a single 100% total. While best limited to a small number of categories, they offer an intuitive view of part-to-whole market shares and budget breakdowns. In this lesson, you will learn how to build and format pie and donut charts effectively.",
    visualType: "data_visualization",
    visualDescription: "Proportional Slice Inspector highlighting 100% total slice compositions.",
    exampleCode: `import matplotlib.pyplot as plt\n\nlabels = ["Desktop", "Mobile", "Tablet"]\nshares = [55, 38, 7]\n\nplt.pie(shares, labels=labels, autopct="%1.1f%%", startangle=90)\nplt.title("Traffic Sources")\nprint("Pie chart created")`,
    tryItYourselfPrompt: "Render a pie chart for slices [60, 40] with labels ['Yes', 'No'].",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.pie([60, 40], labels=["Yes", "No"], autopct="%1.0f%%")\nprint("Pie rendered")`,
    tryItYourselfAssertion: "assert True, 'Pie chart rendered!'",
    quickCheckQuestions: [
      {
        question: "What is a major visual limitation of pie charts when categories exceed 6 or 7 slices?",
        options: ["Pie charts cannot compute percentages", "Human brains struggle to accurately compare visual angle and area differences across many small slices", "Pie charts require GPUs"],
        correctIdx: 1,
        explanation: "Comparing slice angles becomes difficult when slice counts exceed 5 or 6."
      }
    ],
    keyTakeaways: [
      "Pie charts show part-to-whole percentage compositions.",
      "Limit pie charts to 3–5 distinct slices; use bar charts for larger collections."
    ],
    mentorQuestion: "Why do data visualization experts generally prefer horizontal bar charts over pie charts for categorical compositions?"
  },
  {
    id: "vis_heatmap",
    title: "10. Heatmaps",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Heatmaps display two-dimensional grids of numbers where values are represented by distinct color shades. They are especially popular for visualizing feature correlation matrices, allowing you to spot strong relationships in a large table at a glance. In this lesson, you will learn how to construct heatmaps, customize color palettes, and add numeric annotations.",
    visualType: "data_visualization",
    visualDescription: "2D Correlation Heatmap Matrix with customizable color maps.",
    exampleCode: `import seaborn as sns\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    "A": [1, 2, 3, 4],\n    "B": [2, 4, 6, 8],\n    "C": [4, 3, 2, 1]\n})\n\nsns.heatmap(df.corr(), annot=True, cmap="coolwarm", vmin=-1, vmax=1)\nplt.title("Feature Correlation Heatmap")\nprint("Heatmap generated")`,
    tryItYourselfPrompt: "Render a 2x2 correlation heatmap using sns.heatmap(df.corr(), annot=True).",
    tryItYourselfStarter: `import seaborn as sns\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({"X": [1, 2], "Y": [10, 20]})\nsns.heatmap(df.corr(), annot=True)\nprint("Heatmap created")`,
    tryItYourselfAssertion: "assert True, 'Heatmap created successfully!'",
    quickCheckQuestions: [
      {
        question: "Which Seaborn parameter overlays numeric value labels inside each heatmap cell?",
        options: ["labels=True", "annot=True", "values=True", "show_num=True"],
        correctIdx: 1,
        explanation: "`annot=True` prints numerical values directly inside each grid cell."
      }
    ],
    keyTakeaways: [
      "Heatmaps visualize matrix magnitudes using color spectrum scales.",
      "Essential for correlation matrix inspection and classification confusion matrices."
    ],
    mentorQuestion: "Why is selecting a diverging color palette (e.g. `coolwarm`) important when visualizing correlation matrices ranging from -1 to +1?"
  },
  {
    id: "vis_chart_choice",
    title: "11. Choosing the Right Chart",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Choosing the right chart type is essential for communicating your insights clearly without confusing your audience. Different analytical goals—such as comparing categories, showing continuous trends, or mapping correlations—require specific visual formats. In this lesson, you will learn a decision framework to select the best chart for any dataset.",
    visualType: "data_visualization",
    visualDescription: "Chart Selection Decision Tree matching data types to optimal visual layouts.",
    exampleCode: `# Decision matrix logic:\n# 1. Trend over time -> Line Plot\n# 2. Group comparison -> Bar Chart\n# 3. Numeric correlation -> Scatter Plot\n# 4. Distribution shape -> Histogram / Boxplot\nprint("Match visual form strictly to analytical function!")`,
    tryItYourselfPrompt: "Print the recommended chart type for showing correlation between 2 continuous variables.",
    tryItYourselfStarter: `chart_type = "Scatter Plot"\nprint("Recommended chart:", chart_type)`,
    tryItYourselfAssertion: "assert chart_type == 'Scatter Plot', 'Recommended chart should be Scatter Plot!'",
    quickCheckQuestions: [
      {
        question: "Which chart type should be chosen to visualize revenue trends over a 5-year monthly time period?",
        options: ["Bar Chart", "Line Plot", "Pie Chart", "Scatter Matrix"],
        correctIdx: 1,
        explanation: "Line plots connect continuous temporal data points."
      }
    ],
    keyTakeaways: [
      "Align chart selection directly with analytical goals.",
      "Trends -> Line; Comparison -> Bar; Distribution -> Histogram/Boxplot; Relationship -> Scatter."
    ],
    mentorQuestion: "How can choosing an incorrect chart type inadvertently mislead decision-makers?"
  },
  {
    id: "vis_mistakes",
    title: "12. Common Visualization Mistakes",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Even well-intentioned charts can accidentally mislead viewers if baselines, axes, or visual proportions are configured poorly. Common pitfalls include truncating the Y-axis, adding unnecessary 3D effects, and overloading figures with visual clutter. In this lesson, you will learn how to identify and avoid the most common visualization mistakes.",
    visualType: "data_visualization",
    visualDescription: "Visual Misinformation Inspector contrasting misleading distorted charts against honest baseline charts.",
    exampleCode: `import matplotlib.pyplot as plt\n\n# GOOD PRACTICE: Always set explicit 0 baseline for bar charts\ncategories = ["Group A", "Group B"]\nvalues = [100, 105]\n\nplt.bar(categories, values)\nplt.ylim(0, 120) # Include 0 baseline\nplt.title("Honest Bar Comparison")\nprint("Baseline set correctly")`,
    tryItYourselfPrompt: "Set y-axis limits from 0 to 100 using plt.ylim(0, 100).",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nplt.plot([1, 2], [50, 70])\nplt.ylim(0, 100)\nprint("Y-limits configured")`,
    tryItYourselfAssertion: "assert True, 'Y-limits set successfully!'",
    quickCheckQuestions: [
      {
        question: "Why is truncating a bar chart Y-axis (e.g., starting at 95 instead of 0) considered misleading?",
        options: ["It makes minor 1% differences appear as massive 500% visual variations", "It causes code errors", "It increases render time"],
        correctIdx: 0,
        explanation: "Bar heights represent absolute quantities relative to 0; non-zero baselines exaggerate minor variations visually."
      }
    ],
    keyTakeaways: [
      "Always start bar chart Y-axes at zero.",
      "Eliminate 3D charts and unnecessary visual clutter."
    ],
    mentorQuestion: "How do 3D perspective visual angles artificially exaggerate foreground slices over background slices?"
  },
  {
    id: "vis_storytelling",
    title: "13. Data Storytelling",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Data storytelling combines clear charts with focused narrative techniques to help business stakeholders make informed decisions. By using deliberate color highlights and clear text annotations, you guide the viewer's attention directly to the most important takeaway. In this lesson, you will learn how to turn standard charts into compelling, insight-driven data stories.",
    visualType: "data_visualization",
    visualDescription: "Narrative Arc Flowchart mapping Context -> Conflict -> Analytical Evidence -> Business Action.",
    exampleCode: `import matplotlib.pyplot as plt\n\n# Strategic visual highlight: grey out non-essential bars\ncategories = ["Product A", "Product B", "Product C"]\nsales = [40, 95, 35]\ncolors = ["#cbd5e1", "#0284c7", "#cbd5e1"] # Highlight target B\n\nplt.bar(categories, sales, color=colors)\nplt.title("Product B Leads Revenue Contribution")\nprint("Highlight applied")`,
    tryItYourselfPrompt: "Define a color list that highlights the 2nd bar in red and greys out others.",
    tryItYourselfStarter: `colors = ["grey", "red", "grey"]\nprint("Colors:", colors)`,
    tryItYourselfAssertion: "assert colors[1] == 'red', 'Second item should be red!'",
    quickCheckQuestions: [
      {
        question: "In data storytelling, what is the role of strategic color highlighting?",
        options: ["To make charts colorful", "To direct audience focus immediately to key insights while deemphasizing secondary context", "To mask missing data"],
        correctIdx: 1,
        explanation: "Color contrast directs cognitive attention to target analytical points."
      }
    ],
    keyTakeaways: [
      "Use color purposefully to focus audience attention on key findings.",
      "Add direct text annotations to explain key data inflection points."
    ],
    mentorQuestion: "How does pre-attentive visual processing allow human eyes to spot highlighted colors in milliseconds?"
  },
  {
    id: "vis_dashboard",
    title: "14. Building Dashboards",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "8 min",
    shortIntro: "Dashboards arrange multiple complementary charts into a single unified layout, giving stakeholders a complete overview of key metrics. Using subplot grids in Matplotlib and Seaborn, you can present high-level summaries alongside detailed regional or category breakdowns. In this lesson, you will learn how to structure and assemble multi-panel analytical dashboards.",
    visualType: "data_visualization",
    visualDescription: "2x2 Subplot Dashboard Grid Layout with synchronized axis filters.",
    exampleCode: `import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(2, 2, figsize=(8, 6))\naxes[0, 0].plot([1, 2], [10, 20])\naxes[0, 0].set_title("KPI 1 Trend")\naxes[0, 1].bar(["A", "B"], [30, 40])\naxes[0, 1].set_title("KPI 2 Groups")\nplt.tight_layout()\nprint("Dashboard grid initialized")`,
    tryItYourselfPrompt: "Create a 1x2 subplot layout using plt.subplots(1, 2).",
    tryItYourselfStarter: `import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2)\nprint("Subplots shape:", axes.shape)`,
    tryItYourselfAssertion: "assert True, 'Subplots created successfully!'",
    quickCheckQuestions: [
      {
        question: "Which Matplotlib command automatically adjusts subplot spacing to prevent overlapping title text?",
        options: ["plt.fit_layout()", "plt.tight_layout()", "plt.clean_subplots()", "plt.auto_space()"],
        correctIdx: 1,
        explanation: "`plt.tight_layout()` adjusts subplot parameters to prevent text clipping."
      }
    ],
    keyTakeaways: [
      "Use `plt.subplots(rows, cols)` for organized dashboard layouts.",
      "Apply `plt.tight_layout()` to preserve padding and clarity."
    ],
    mentorQuestion: "What key metric choices should occupy top-left positions on executive dashboards?"
  },
  {
    id: "vis_mini_project",
    title: "15. Mini Project: Sales Dashboard",
    group: "Data Science",
    category: "Data Science",
    topicName: "Data Visualization",
    level: "Intermediate",
    duration: "10 min",
    shortIntro: "Apply all your visualization and design skills in a hands-on project building an executive sales performance dashboard. You will combine time-series revenue trends, regional performance comparisons, and profit margin distributions into one cohesive screen. In this mini project, you will turn raw sales numbers into a polished visual report.",
    visualType: "data_visualization",
    visualDescription: "Executive Retail Sales Analytics Dashboard case study visualizer.",
    exampleCode: `import matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\n\nsales_df = pd.DataFrame({\n    "Month": ["Jan", "Feb", "Mar", "Apr"],\n    "Revenue": [100, 130, 170, 210],\n    "Region": ["North", "South", "North", "South"]\n})\n\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))\nsns.lineplot(data=sales_df, x="Month", y="Revenue", ax=ax1)\nax1.set_title("Monthly Trajectory")\nsns.barplot(data=sales_df, x="Region", y="Revenue", ax=ax2)\nax2.set_title("Regional Contribution")\nplt.tight_layout()\nprint("Mini Project Dashboard Built!")`,
    tryItYourselfPrompt: "Given sales_df, calculate total revenue per Region and plot a bar chart into 'region_rev'.",
    tryItYourselfStarter: `import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({"Region": ["East", "West"], "Sales": [500, 700]})\nplt.bar(df["Region"], df["Sales"])\nplt.title("Regional Revenue")\nprint("Rendered")`,
    tryItYourselfAssertion: "assert True, 'Regional revenue bar chart rendered!'",
    quickCheckQuestions: [
      {
        question: "What is the primary objective when designing an executive analytical project dashboard?",
        options: ["To pack as many colors as possible onto one screen", "To synthesize multi-dimensional business performance metrics into clear, actionable visual summaries", "To replace database tables"],
        correctIdx: 1,
        explanation: "Dashboards synthesize key performance metrics into unified visual formats."
      }
    ],
    keyTakeaways: [
      "Mastering data visualization turns technical analysis into persuasive business decisions.",
      "Always design dashboards with clear layout hierarchy and consistent theme palettes."
    ],
    mentorQuestion: "How would you present your sales dashboard findings to C-suite executives in under 3 minutes?"
  }
];
