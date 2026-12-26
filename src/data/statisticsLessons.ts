import { Lesson } from "../types/lessonTypes";

export const statisticsLessons: Lesson[] = [
  {
    id: "stat_intro",
    title: "1. Why Statistics Matters in Data Science",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Statistics provides the mathematical foundation that allows data scientists to separate real patterns from random noise. By quantifying uncertainty and testing claims with data, you can make confident decisions instead of relying on guesswork. In this lesson, you will learn what statistics is, why it powers modern data science, and how descriptive and inferential methods work.",
    visualType: "statistics",
    visualDescription: "Descriptive vs Inferential Statistics visualizer comparing sample observation vs population inference.",
    exampleCode: `import numpy as np\n\n# Simulating noise vs signal\nnp.random.seed(42)\nsignal = 100\nnoise = np.random.normal(0, 5, 100)\nobserved = signal + noise\n\nprint(f"True Signal: {signal}")\nprint(f"Sample Mean Observed: {np.mean(observed):.2f}")`,
    tryItYourselfPrompt: "Calculate the sample mean of [10, 20, 30, 40, 50] using np.mean().",
    tryItYourselfStarter: `import numpy as np\nval = np.mean([10, 20, 30, 40, 50])\nprint("Sample Mean:", val)`,
    tryItYourselfAssertion: "assert val == 30.0, 'Sample mean should be 30.0!'",
    quickCheckQuestions: [
      {
        question: "What is the primary goal of inferential statistics in Data Science?",
        options: ["To store data in database tables", "To draw reliable conclusions about a whole population using sample data", "To plot line charts"],
        correctIdx: 1,
        explanation: "Inferential statistics uses sample observations to generalize findings to larger populations with quantifiable certainty."
      }
    ],
    keyTakeaways: [
      "Descriptive statistics summarizes observed sample data.",
      "Inferential statistics draws population conclusions under uncertainty."
    ],
    mentorQuestion: "Why is taking a truly random sample necessary for inferential statistics to be valid?"
  },
  {
    id: "stat_pop_sample",
    title: "2. Population vs. Sample",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "A population represents the entire group of individuals or records you want to study, while a sample is a smaller, manageable subset taken from that group. Because gathering data on millions of users is rarely practical, analysts use sample statistics to estimate true population parameters. In this lesson, you will learn the key differences between populations, samples, parameters, and statistics.",
    visualType: "statistics",
    visualDescription: "Population Circle ($N$) with randomly extracted Sample Subset ($n$) diagram.",
    exampleCode: `import numpy as np\n\n# Full Population (N=1,000,000)\npop = np.random.normal(70, 10, 1000000)\n\n# Sample Subset (n=100)\nsample = np.random.choice(pop, size=100)\n\nprint(f"Population Mean (mu): {pop.mean():.4f}")\nprint(f"Sample Mean (x_bar): {sample.mean():.4f}")`,
    tryItYourselfPrompt: "Extract a random sample of size 50 from array 'pop' using np.random.choice(pop, 50) into 'sample_50'.",
    tryItYourselfStarter: `import numpy as np\npop = np.array(range(1000))\nsample_50 = np.random.choice(pop, 50)\nprint("Sample length:", len(sample_50))`,
    tryItYourselfAssertion: "assert len(sample_50) == 50, 'Sample length should be 50!'",
    quickCheckQuestions: [
      {
        question: "Which Greek symbol standardly denotes population mean?",
        options: ["\\bar{x}", "\\mu", "\\sigma", "\\alpha"],
        correctIdx: 1,
        explanation: "The Greek letter $\\mu$ (mu) denotes population mean, whereas $\\bar{x}$ denotes sample mean."
      }
    ],
    keyTakeaways: [
      "Populations represent entire sets; Samples are subsets.",
      "Sample statistics estimate unknown population parameters."
    ],
    mentorQuestion: "How does sampling bias destroy the validity of sample estimates?"
  },
  {
    id: "stat_mean",
    title: "3. Mean (Average)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The arithmetic mean, commonly known as the average, is calculated by adding all numbers together and dividing by the total count. It represents the central balance point of your data, but it can be easily distorted if extreme high or low values are present. In this lesson, you will learn how to calculate the mean and recognize when extreme values might pull it off balance.",
    visualType: "statistics",
    visualDescription: "Fulcrum Seesaw visualizer showing how extreme values pull the center of gravity mean.",
    exampleCode: `import numpy as np\n\nvalues = [50, 52, 55, 58, 60, 500] # 500 is an extreme outlier\nmean_val = np.mean(values)\nprint(f"Mean with outlier: {mean_val:.2f}")`,
    tryItYourselfPrompt: "Compute the mean of [10, 20, 30] using sum() and len().",
    tryItYourselfStarter: `nums = [10, 20, 30]\nmean_val = sum(nums) / len(nums)\nprint("Mean:", mean_val)`,
    tryItYourselfAssertion: "assert mean_val == 20.0, 'Mean should equal 20.0!'",
    quickCheckQuestions: [
      {
        question: "What is a major limitation of the arithmetic mean?",
        options: ["It cannot be computed for numbers", "It is heavily pulled and skewed by extreme outliers", "It is always zero"],
        correctIdx: 1,
        explanation: "Every value contributes linearly to the sum, so extreme outliers heavily pull the arithmetic mean."
      }
    ],
    keyTakeaways: [
      "Mean represents the mathematical balance point of a dataset.",
      "Extremely sensitive to skewed values and outliers."
    ],
    mentorQuestion: "Why is reporting mean salary in a tech company with a billionaire founder misleading?"
  },
  {
    id: "stat_median",
    title: "4. Median",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The median is the exact middle number in an ordered dataset, dividing your values into two equal halves so that 50% fall below and 50% fall above. Unlike the mean, the median is not influenced by extreme outliers, making it ideal for skewed data like salaries or home prices. In this lesson, you will learn how to find and interpret the median value of a dataset.",
    visualType: "statistics",
    visualDescription: "Sorted Array Splitter demonstrating 50th percentile rank placement.",
    exampleCode: `import numpy as np\n\nvalues = [50, 52, 55, 58, 60, 500]\nmedian_val = np.median(values)\nprint(f"Median: {median_val:.2f} (50th percentile, unaffected by 500)")`,
    tryItYourselfPrompt: "Calculate the median of [1, 3, 5, 7, 9] into 'm'.",
    tryItYourselfStarter: `import numpy as np\nm = np.median([1, 3, 5, 7, 9])\nprint("Median:", m)`,
    tryItYourselfAssertion: "assert m == 5.0, 'Median should be 5.0!'",
    quickCheckQuestions: [
      {
        question: "Why is median used instead of mean for skewed distributions like household income?",
        options: ["Median is robust to outliers and represents the true typical middle household", "Median is always larger than mean", "Median requires less memory"],
        correctIdx: 0,
        explanation: "Outliers do not pull the 50th percentile rank value, providing a robust center metric."
      }
    ],
    keyTakeaways: [
      "The median marks the exact 50% midpoint of ordered data.",
      "Robust against skewed distributions and extreme outliers."
    ],
    mentorQuestion: "How is the median calculated when a dataset contains an even number of observations?"
  },
  {
    id: "stat_mode",
    title: "5. Mode",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "The mode is the specific value or category that appears most frequently across your observations. It is especially valuable because it works on both numeric data and non-numeric categorical text, such as the most popular product color or top customer city. In this lesson, you will learn how to identify the mode and understand unimodal versus bimodal distributions.",
    visualType: "statistics",
    visualDescription: "Frequency Distribution Bar Chart highlighting peak frequency modes.",
    exampleCode: `import pandas as pd\n\ndata = pd.Series(["Red", "Blue", "Blue", "Green", "Blue"])\nmode_val = data.mode()[0]\nprint(f"Most Frequent Color (Mode): {mode_val}")`,
    tryItYourselfPrompt: "Find the mode of pd.Series([10, 20, 20, 30]) into 'm_val'.",
    tryItYourselfStarter: `import pandas as pd\ns = pd.Series([10, 20, 20, 30])\nm_val = s.mode()[0]\nprint("Mode:", m_val)`,
    tryItYourselfAssertion: "assert m_val == 20, 'Mode should equal 20!'",
    quickCheckQuestions: [
      {
        question: "Which central tendency measure applies directly to non-numeric categorical data?",
        options: ["Mean", "Median", "Mode", "Standard Deviation"],
        correctIdx: 2,
        explanation: "Mode measures categorical frequency counts without requiring numerical ordering."
      }
    ],
    keyTakeaways: [
      "Mode indicates peak frequency occurrences.",
      "Essential metric for summarizing categorical distributions."
    ],
    mentorQuestion: "What does it mean if a numerical distribution is bimodal?"
  },
  {
    id: "stat_range",
    title: "6. Range & Interquartile Range (IQR)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Range and Interquartile Range (IQR) describe how spread out or clustered your data values are across their distribution. While the full range simply subtracts the minimum from the maximum, the IQR focuses exclusively on the middle 50% of your data to avoid outlier distortion. In this lesson, you will learn how to compute the range and IQR to measure data spread.",
    visualType: "statistics",
    visualDescription: "Boxplot Percentile Partitioning highlighting Q1, Q2, Q3, and $IQR = Q3 - Q1$.",
    exampleCode: `import numpy as np\n\ndata = np.array([10, 12, 15, 18, 20, 22, 25, 28, 30, 100])\nrange_val = np.ptp(data) # max - min\nq75, q25 = np.percentile(data, [75, 25])\niqr_val = q75 - q25\n\nprint(f"Total Range: {range_val}")\nprint(f"IQR (Middle 50%): {iqr_val}")`,
    tryItYourselfPrompt: "Compute IQR for data = [10, 20, 30, 40, 50, 60, 70, 80] using np.percentile.",
    tryItYourselfStarter: `import numpy as np\ndata = [10, 20, 30, 40, 50, 60, 70, 80]\nq75, q25 = np.percentile(data, [75, 25])\niqr = q75 - q25\nprint("IQR:", iqr)`,
    tryItYourselfAssertion: "assert iqr > 0, 'IQR should be positive!'",
    quickCheckQuestions: [
      {
        question: "How is Interquartile Range (IQR) defined?",
        options: ["Q3 - Q1 (75th percentile minus 25th percentile)", "Max - Min", "Mean minus Median"],
        correctIdx: 0,
        explanation: "$IQR = Q3 - Q1$ captures the central 50% spread of the data."
      }
    ],
    keyTakeaways: [
      "Range measures total extreme span ($Max - Min$).",
      "IQR measures the robust middle 50% spread ($Q3 - Q1$)."
    ],
    mentorQuestion: "Why is IQR used in the standard $1.5 \times IQR$ rule to identify statistical outliers?"
  },
  {
    id: "stat_variance",
    title: "7. Variance",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Variance measures the average squared distance that each data point sits from the overall sample mean. Squaring each difference ensures that positive and negative deviations do not cancel each other out, providing a reliable measure of total dispersion. In this lesson, you will learn how variance is calculated and why Bessel's correction uses n minus 1 for samples.",
    visualType: "statistics",
    visualDescription: "Squared Deviation Area Inspector illustrating $(x - \mu)^2$ error squares.",
    exampleCode: `import numpy as np\n\ndata = [2, 4, 4, 4, 5, 5, 7, 9]\nvar_val = np.var(data, ddof=1) # ddof=1 for sample variance\nprint(f"Sample Variance: {var_val:.4f}")`,
    tryItYourselfPrompt: "Calculate sample variance of [5, 10, 15] using np.var(..., ddof=1).",
    tryItYourselfStarter: `import numpy as np\nv = np.var([5, 10, 15], ddof=1)\nprint("Variance:", v)`,
    tryItYourselfAssertion: "assert v == 25.0, 'Sample variance should equal 25.0!'",
    quickCheckQuestions: [
      {
        question: "Why do we square deviation differences $(x - \bar{x})^2$ when calculating variance?",
        options: ["To eliminate negative signs so positive and negative distances do not cancel out to zero", "To make numbers smaller", "To calculate logarithms"],
        correctIdx: 0,
        explanation: "Squaring prevents positive and negative deviation distances from cancelling each other out to zero."
      }
    ],
    keyTakeaways: [
      "Variance measures dispersion in squared units.",
      "Sample variance divides by $n - 1$ (Bessel's correction) to prevent underestimation bias."
    ],
    mentorQuestion: "Why does dividing by $n-1$ instead of $n$ yield an unbiased estimate of population variance?"
  },
  {
    id: "stat_std_dev",
    title: "8. Standard Deviation",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Standard deviation is calculated as the square root of variance, returning your measure of data spread back into original measurement units. It tells you on average how far typical observations wander away from the center mean, making it intuitive to communicate to stakeholders. In this lesson, you will learn how to calculate and interpret standard deviation.",
    visualType: "statistics",
    visualDescription: "Standard Deviation Sigma Bounds ($\pm 1\sigma, \pm 2\sigma, \pm 3\sigma$) on distribution curve.",
    exampleCode: `import numpy as np\n\ndata = [10, 12, 14, 16, 18, 20]\nstd_val = np.std(data, ddof=1)\nprint(f"Standard Deviation: {std_val:.2f} units")`,
    tryItYourselfPrompt: "Compute sample std dev for [10, 20, 30] into 'std_val'.",
    tryItYourselfStarter: `import numpy as np\nstd_val = np.std([10, 20, 30], ddof=1)\nprint("Std Dev:", std_val)`,
    tryItYourselfAssertion: "assert round(std_val, 2) == 10.0, 'Std Dev should be 10.0!'",
    quickCheckQuestions: [
      {
        question: "What is the primary advantage of Standard Deviation over Variance?",
        options: ["It is measured in the exact same original units as the data", "It is always equal to 1", "It ignores negative numbers"],
        correctIdx: 0,
        explanation: "Taking the square root converts variance back into original measurement units ($e.g., \$ \text{dollars}$ instead of $\$^2$)."
      }
    ],
    keyTakeaways: [
      "Standard deviation equals the square root of variance.",
      "Expresses data dispersion in original measurement units."
    ],
    mentorQuestion: "If two stocks have the exact same mean return of 8%, but Stock A has $\sigma=2\%$ and Stock B has $\sigma=25\%$, which is riskier?"
  },
  {
    id: "stat_percentiles",
    title: "9. Percentiles & Quantiles",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Percentiles divide a sorted dataset into 100 equal slices to show where a specific observation ranks relative to the rest of the group. For instance, scoring in the 90th percentile means your score is higher than or equal to 90% of all participants. In this lesson, you will learn how to compute percentiles and use quartiles to understand relative positions.",
    visualType: "statistics",
    visualDescription: "Percentile Rank Inspector mapping raw scores to cumulative percentage ranks.",
    exampleCode: `import numpy as np\n\nscores = np.array([45, 55, 60, 72, 80, 85, 90, 95, 98, 100])\np90 = np.percentile(scores, 90)\nprint(f"90th Percentile Score: {p90:.1f}")`,
    tryItYourselfPrompt: "Calculate the 75th percentile of range(1, 101) using np.percentile.",
    tryItYourselfStarter: `import numpy as np\np75 = np.percentile(list(range(1, 101)), 75)\nprint("75th Percentile:", p75)`,
    tryItYourselfAssertion: "assert p75 == 75.25 or p75 == 75.0 or p75 == 75, '75th percentile should be ~75!'",
    quickCheckQuestions: [
      {
        question: "If your score on a standardized test is at the 85th percentile, what does that mean?",
        options: ["You scored 85% correct answers", "You scored equal to or higher than 85% of test takers", "85% of people beat you"],
        correctIdx: 1,
        explanation: "Percentile rank indicates the percentage of the comparison group that scored below or equal to your value."
      }
    ],
    keyTakeaways: [
      "Percentiles measure relative position rank within an ordered dataset.",
      "Quartiles split data into 25% ($Q1$), 50% ($Q2$), and 75% ($Q3$) chunks."
    ],
    mentorQuestion: "What is the relationship between the 50th percentile, 2nd quartile, and median?"
  },
  {
    id: "stat_probability",
    title: "10. Introduction to Probability",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Probability provides a mathematical scale from 0 to 1 that quantifies how likely an event is to happen under uncertain conditions. Understanding basic probabilities, joint occurrences, and conditional probabilities helps data scientists assess risks and evaluate outcomes. In this lesson, you will learn the foundational rules of probability and how they apply to data scenarios.",
    visualType: "statistics",
    visualDescription: "Venn Diagram Probability Sandbox showing overlapping set intersections.",
    exampleCode: `# Fair die roll simulation\nOutcomes = [1, 2, 3, 4, 5, 6]\nEven_Events = [2, 4, 6]\np_even = len(Even_Events) / len(Outcomes)\nprint(f"P(Even Roll) = {p_even:.2f}")`,
    tryItYourselfPrompt: "Calculate probability of rolling a number > 4 on a standard 6-sided die into 'p_val'.",
    tryItYourselfStarter: `outcomes = [1, 2, 3, 4, 5, 6]\nfavorable = [5, 6]\np_val = len(favorable) / len(outcomes)\nprint("P(X > 4):", p_val)`,
    tryItYourselfAssertion: "assert round(p_val, 2) == 0.33, 'Probability should be ~0.33!'",
    quickCheckQuestions: [
      {
        question: "What is the probability range scale for any valid event?",
        options: ["-1 to +1", "0 to 1 (or 0% to 100%)", "0 to infinity"],
        correctIdx: 1,
        explanation: "Probabilities are strictly bounded between 0 (impossible) and 1 (certain)."
      }
    ],
    keyTakeaways: [
      "Probabilities range from 0 (impossible) to 1 (certain).",
      "Conditional probability $P(A|B)$ calculates event likelihood given prior knowledge."
    ],
    mentorQuestion: "What makes two events independent versus mutually exclusive?"
  },
  {
    id: "stat_distributions",
    title: "11. Common Probability Distributions",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Probability distributions describe the mathematical patterns and shapes that random variables follow across possible values. Different real-world processes follow specific distributions, such as coin tosses following Binomial distributions or customer arrivals following Poisson models. In this lesson, you will learn to identify common distributions and when to use them.",
    visualType: "statistics",
    visualDescription: "Multi-Distribution Simulator comparing Binomial, Poisson, and Uniform shapes.",
    exampleCode: `import numpy as np\n\n# Binomial: 10 coin flips, 50% probability, simulated 1,000 times\nflips = np.random.binomial(n=10, p=0.5, size=1000)\nprint(f"Average Heads in 10 flips: {flips.mean():.2f}")`,
    tryItYourselfPrompt: "Simulate 100 Poisson trials with lambda parameter = 5 using np.random.poisson(5, 100).",
    tryItYourselfStarter: `import numpy as np\ntrials = np.random.poisson(lam=5, size=100)\nprint("Mean count:", trials.mean())`,
    tryItYourselfAssertion: "assert len(trials) == 100, 'Trials count should be 100!'",
    quickCheckQuestions: [
      {
        question: "Which distribution models success counts in a fixed number of independent Yes/No trials?",
        options: ["Poisson", "Binomial", "Uniform", "Exponential"],
        correctIdx: 1,
        explanation: "Binomial distributions model binary outcome totals across $n$ independent Bernoulli trials."
      }
    ],
    keyTakeaways: [
      "Binomial models fixed success trial counts.",
      "Poisson models event frequencies occurring over continuous time windows."
    ],
    mentorQuestion: "Which distribution best models customer call arrivals at a helpdesk per hour?"
  },
  {
    id: "stat_normal",
    title: "12. The Normal Distribution & Z-Scores",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "The normal distribution, often called the bell curve, is a symmetrical distribution where values cluster evenly around a central mean. Standardizing values into Z-scores tells you exactly how many standard deviations a point sits above or below the mean under the Empirical Rule. In this lesson, you will learn how normal distributions behave and how to calculate Z-scores.",
    visualType: "statistics",
    visualDescription: "Gaussian Bell Curve with Empirical Rule Shading (68-95-99.7%) and Z-Score Marker.",
    exampleCode: `import numpy as np\n\nmu, sigma = 100, 15\nscore = 130\nz_score = (score - mu) / sigma\nprint(f"Z-Score for {score}: {z_score:.2f} (30 points = 2 std dev above mean)")`,
    tryItYourselfPrompt: "Calculate Z-score for x=85, mean=70, std=10 into 'z'.",
    tryItYourselfStarter: `x, mean, std = 85, 70, 10\nz = (x - mean) / std\nprint("Z-Score:", z)`,
    tryItYourselfAssertion: "assert z == 1.5, 'Z-Score should equal 1.5!'",
    quickCheckQuestions: [
      {
        question: "According to the empirical rule, what percentage of data falls within $\pm 2$ standard deviations of the mean in a Gaussian normal distribution?",
        options: ["68%", "95%", "99.7%", "50%"],
        correctIdx: 1,
        explanation: "The empirical rule specifies 68% within $\pm 1\sigma$, 95% within $\pm 2\sigma$, and 99.7% within $\pm 3\sigma$."
      }
    ],
    keyTakeaways: [
      "Normal distribution curves are symmetric around mean $\mu$.",
      "Z-scores standardize values into standard deviation distance units."
    ],
    mentorQuestion: "Why is a data point with a Z-score of $+3.5$ considered an outlier?"
  },
  {
    id: "stat_causation",
    title: "13. Correlation vs. Causation",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Correlation measures whether two variables tend to change together, but it does not prove that one variable actually causes the other to happen. Hidden third factors, known as confounding variables, frequently create strong statistical correlations that are completely coincidental. In this lesson, you will learn how to distinguish between correlation and causation.",
    visualType: "statistics",
    visualDescription: "Confounding Variable Node Diagram illustrating Spurious Correlations.",
    exampleCode: `# Spurious Correlation Example:\n# Ice cream sales and drowning rates both correlate with summer heat!\nconfounder = "Summer Heat"\nprint(f"Confounding factor '{confounder}' causes both ice cream sales and swimming!")`,
    tryItYourselfPrompt: "Print the term for a third hidden variable that creates a false apparent correlation.",
    tryItYourselfStarter: `term = "Confounding Variable"\nprint("Term:", term)`,
    tryItYourselfAssertion: "assert term == 'Confounding Variable', 'Term should be Confounding Variable!'",
    quickCheckQuestions: [
      {
        question: "If ice cream sales and sunscreen sales are strongly correlated ($r = +0.95$), can we claim ice cream causes sunscreen purchases?",
        options: ["Yes, correlation implies direct causation", "No, correlation does not prove causation; both are driven by the confounding factor of hot weather", "Yes, if p < 0.05"],
        correctIdx: 1,
        explanation: "Correlation alone never proves causation; confounding factors often drive simultaneous movements."
      }
    ],
    keyTakeaways: [
      "Correlation $\neq$ Causation.",
      "Controlled randomized experiments (A/B tests) are required to prove causal impact."
    ],
    mentorQuestion: "How do randomized control trials (RCTs) isolate causal impact from confounding variables?"
  },
  {
    id: "stat_covariance",
    title: "14. Covariance & Correlation Coefficient",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Covariance and Pearson's correlation coefficient quantify the direction and linear strength of relationships between two numeric features. Pearson's r standardizes raw covariance into an intuitive scale between -1.0 and +1.0, making comparisons across different units straightforward. In this lesson, you will learn how to calculate and interpret correlation coefficients.",
    visualType: "statistics",
    visualDescription: "Pearson Correlation Coefficient Scale ranging from -1.0 (Inverse) to 0.0 (None) to +1.0 (Positive).",
    exampleCode: `import numpy as np\n\nx = [1, 2, 3, 4, 5]\ny = [2, 4, 5, 8, 10]\ncorr_matrix = np.corrcoef(x, y)\nr = corr_matrix[0, 1]\nprint(f"Pearson Correlation r = {r:.4f}")`,
    tryItYourselfPrompt: "Calculate correlation coefficient between [1, 2, 3] and [3, 2, 1] using np.corrcoef.",
    tryItYourselfStarter: `import numpy as np\nr_val = np.corrcoef([1, 2, 3], [3, 2, 1])[0, 1]\nprint("r:", r_val)`,
    tryItYourselfAssertion: "assert round(r_val, 1) == -1.0, 'Correlation should be -1.0!'",
    quickCheckQuestions: [
      {
        question: "What does a Pearson correlation coefficient of $r = -0.92$ indicate?",
        options: ["No relationship", "Strong inverse (negative) linear relationship", "Weak positive relationship"],
        correctIdx: 1,
        explanation: "Values close to -1.0 indicate strong inverse linear associations where $Y$ decreases as $X$ increases."
      }
    ],
    keyTakeaways: [
      "Covariance measures joint directional drift in raw units.",
      "Pearson correlation standardizes scale from $-1.0$ (perfect inverse) to $+1.0$ (perfect positive)."
    ],
    mentorQuestion: "Why can Pearson correlation fail to detect strong non-linear relationships like $y = x^2$?"
  },
  {
    id: "stat_sampling",
    title: "15. Sampling Distributions & Central Limit Theorem",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "The Central Limit Theorem is one of the most powerful theorems in statistics, stating that the average of random samples will form a normal bell curve even if the original population is heavily skewed. This mathematical guarantee allows data scientists to make confident inferences about large populations using relatively small samples. In this lesson, you will learn how sampling distributions work.",
    visualType: "statistics",
    visualDescription: "Central Limit Theorem Visualizer converting skewed uniform/exponential distributions into normal sample means.",
    exampleCode: `import numpy as np\n\n# Heavily skewed exponential population\npop = np.random.exponential(scale=2, size=100000)\n\n# Calculate 1,000 sample means (n=30)\nsample_means = [np.mean(np.random.choice(pop, size=30)) for _ in range(1000)]\nprint(f"Sample Means Mean: {np.mean(sample_means):.2f} (Normal curve generated!)")`,
    tryItYourselfPrompt: "Generate 50 sample means of size 30 from a uniform distribution np.random.uniform(0, 1, 1000).",
    tryItYourselfStarter: `import numpy as np\npop = np.random.uniform(0, 1, 1000)\nmeans = [np.mean(np.random.choice(pop, 30)) for _ in range(50)]\nprint("Generated means count:", len(means))`,
    tryItYourselfAssertion: "assert len(means) == 50, 'Should generate 50 sample means!'",
    quickCheckQuestions: [
      {
        question: "What fundamental property does the Central Limit Theorem guarantee about sample means as $n$ increases?",
        options: ["Sample means become equal to 0", "The distribution of sample means approaches a normal distribution regardless of population shape", "Sample size shrinks"],
        correctIdx: 1,
        explanation: "CLT guarantees that sampling distributions of means converge toward normality as sample size $n \ge 30$."
      }
    ],
    keyTakeaways: [
      "The Central Limit Theorem is the foundation of inferential statistics and hypothesis testing.",
      "As $n \ge 30$, sample means form a normal distribution around population mean $\mu$."
    ],
    mentorQuestion: "How does the Standard Error of the Mean ($SE = \frac{\sigma}{\sqrt{n}}$) change as sample size $n$ quadruples?"
  },
  {
    id: "stat_confidence",
    title: "16. Confidence Intervals",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "A confidence interval provides an estimated range of values that is likely to contain the true, unknown population parameter with a specified level of certainty, such as 95%. Instead of reporting a single point estimate, confidence intervals communicate the margin of error and precision of your study. In this lesson, you will learn how to construct and interpret confidence intervals.",
    visualType: "statistics",
    visualDescription: "95% Confidence Interval Span Inspector showing margin of error bounds.",
    exampleCode: `import numpy as np\nfrom scipy import stats\n\nsample = np.array([12, 15, 14, 16, 18, 13, 17, 15])\nmean = np.mean(sample)\nsem = stats.sem(sample) # Standard Error\nci = stats.t.interval(0.95, df=len(sample)-1, loc=mean, scale=sem)\nprint(f"Mean: {mean:.2f}, 95% CI Bounds: ({ci[0]:.2f}, {ci[1]:.2f})")`,
    tryItYourselfPrompt: "Compute standard error of mean for sample = [10, 20, 30] using scipy.stats.sem.",
    tryItYourselfStarter: `from scipy import stats\nse = stats.sem([10, 20, 30])\nprint("Standard Error:", se)`,
    tryItYourselfAssertion: "assert se > 0, 'Standard Error should be positive!'",
    quickCheckQuestions: [
      {
        question: "What does a 95% Confidence Interval for mean salary ($[\$70k, \$80k]$) mean?",
        options: ["There is a 95% probability that true population mean lies between \$70k and \$80k across repeated samples", "95% of individuals earn between \$70k and \$80k", "The mean changes by 95%"],
        correctIdx: 0,
        explanation: "Across repeated independent samples, 95% of constructed interval bounds will successfully capture the true population parameter."
      }
    ],
    keyTakeaways: [
      "Confidence intervals express parameter estimation precision.",
      "Margin of error narrows as sample size $n$ increases or variance shrinks."
    ],
    mentorQuestion: "Why does increasing confidence from 95% to 99% widen the interval span?"
  },
  {
    id: "stat_hypothesis",
    title: "17. Hypothesis Testing Foundations",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Hypothesis testing is a structured scientific method used to evaluate whether observed differences in data are genuine or just random chance. You start with a default null hypothesis assuming no effect and test whether the sample evidence is strong enough to reject it in favor of an alternative hypothesis. In this lesson, you will learn how to set up formal hypothesis tests.",
    visualType: "statistics",
    visualDescription: "Null Hypothesis $H_0$ vs Alternative Hypothesis $H_1$ Rejection Region diagram.",
    exampleCode: `# Hypothesis Testing Setup:\n# H0: New UI design has NO effect on conversion rate.\n# H1: New UI design INCREASES conversion rate.\nalpha = 0.05 # Significance threshold\nprint(f"Testing H0 at significance level alpha = {alpha}")`,
    tryItYourselfPrompt: "Define alpha significance level as 0.05 in a variable 'alpha'.",
    tryItYourselfStarter: `alpha = 0.05\nprint("Alpha set to:", alpha)`,
    tryItYourselfAssertion: "assert alpha == 0.05, 'Alpha should be 0.05!'",
    quickCheckQuestions: [
      {
        question: "What does the Null Hypothesis ($H_0$) represent in statistical testing?",
        options: ["The claim that a significant effect or difference exists", "The default baseline assumption that there is no effect, no difference, or no change", "A proven fact"],
        correctIdx: 1,
        explanation: "$H_0$ represents the baseline default assumption of no effect or no difference."
      }
    ],
    keyTakeaways: [
      "Set $H_0$ (no effect) and $H_1$ (effect exists) prior to observing data.",
      "Significance level $\alpha$ (typically 0.05) sets the threshold for rejecting $H_0$."
    ],
    mentorQuestion: "Why do statisticians say 'fail to reject $H_0$' instead of 'accept $H_0$'?"
  },
  {
    id: "stat_pvalue",
    title: "18. p-Values & Significance",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "The p-value measures the probability of seeing your sample results, or something more extreme, if the null hypothesis were completely true. Comparing your p-value against a chosen significance threshold like 0.05 determines whether your findings are statistically significant. In this lesson, you will learn how to calculate and interpret p-values in decision-making.",
    visualType: "statistics",
    visualDescription: "Interactive P-Value Tail Area Shading Visualizer.",
    exampleCode: `from scipy import stats\n\n# 1-Sample T-test comparing sample mean to benchmark 100\nsample = [105, 108, 112, 109, 115]\nt_stat, p_val = stats.ttest_1samp(sample, 100)\n\nprint(f"t-statistic: {t_stat:.3f}, p-value: {p_val:.4f}")\nif p_val < 0.05:\n    print("Reject H0: Statistically significant difference!")`,
    tryItYourselfPrompt: "Run a 1-sample t-test on [10, 12, 14] against popmean=10 using stats.ttest_1samp.",
    tryItYourselfStarter: `from scipy import stats\nt_stat, p_val = stats.ttest_1samp([10, 12, 14], 10)\nprint("P-value:", p_val)`,
    tryItYourselfAssertion: "assert p_val > 0, 'P-value calculated successfully!'",
    quickCheckQuestions: [
      {
        question: "If a statistical test yields $p = 0.02$ at $\alpha = 0.05$, what is the correct decision?",
        options: ["Reject H0 because p < 0.05", "Fail to reject H0", "Increase alpha level"],
        correctIdx: 0,
        explanation: "Because $p=0.02 < \alpha=0.05$, the observed data is sufficiently improbable under $H_0$, so we reject $H_0$."
      }
    ],
    keyTakeaways: [
      "Small p-values ($p < 0.05$) indicate strong evidence against $H_0$.",
      "p-value measures data compatibility under $H_0$, not the probability that $H_0$ is true."
    ],
    mentorQuestion: "What are Type I errors (False Positives) and Type II errors (False Negatives) in statistical testing?"
  },
  {
    id: "stat_interpretation",
    title: "19. Interpreting Statistical Results",
    group: "Data Science",
    category: "Data Science",
    topicName: "Statistics",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Interpreting statistical results requires balancing statistical significance (whether an effect is real) with practical significance (whether the effect is large enough to matter in business). Evaluating effect size alongside p-values ensures you don't overreact to tiny differences found in massive datasets. In this lesson, you will learn how to translate statistical findings into sound business decisions.",
    visualType: "statistics",
    visualDescription: "Statistical Significance vs Practical Significance Matrix.",
    exampleCode: `# Large sample size can make a tiny $0.001 increase statistically significant (p < 0.05),\n# but practically useless for business revenue!\nprint("Always evaluate both p-value AND Effect Size (e.g. Cohen's d)!")`,
    tryItYourselfPrompt: "Print the two metrics needed to evaluate statistical vs practical significance.",
    tryItYourselfStarter: `m1, m2 = "p-value", "Effect Size"\nprint(f"Metrics: {m1} and {m2}")`,
    tryItYourselfAssertion: "assert m1 == 'p-value' and m2 == 'Effect Size', 'Check metrics!'",
    quickCheckQuestions: [
      {
        question: "Can an experiment yield a statistically significant p-value ($p < 0.001$) for an effect that is practically meaningless?",
        options: ["Yes, huge sample sizes ($n=1,000,000$) can make trivial differences statistically significant", "No, p < 0.05 guarantees massive business value", "Only in finance"],
        correctIdx: 0,
        explanation: "With massive sample sizes, minute, practically meaningless differences attain statistical significance ($p < 0.05$)."
      }
    ],
    keyTakeaways: [
      "Statistical significance tests whether an effect exists beyond random chance.",
      "Effect size quantifies the practical magnitude and business impact of the effect."
    ],
    mentorQuestion: "How does reporting confidence intervals alongside effect sizes prevent misleading statistical conclusions?"
  }
];
