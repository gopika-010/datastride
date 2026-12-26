import { Lesson } from "../types/lessonTypes";

export const mlFundamentalsLessons: Lesson[] = [
  {
    id: "ml_what_is",
    title: "1. What is Machine Learning?",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Machine Learning is a branch of Artificial Intelligence where computers learn patterns directly from data rather than relying on hand-written rules. Instead of programming every single decision manually, you feed example data to an algorithm that figures out the underlying relationships on its own. In this lesson, you will learn the core philosophy of Machine Learning and how it differs from traditional coding.",
    visualType: "machine_learning",
    visualDescription: "Traditional Programming (Data + Rules -> Answers) vs Machine Learning (Data + Answers -> Rules) Diagram.",
    exampleCode: `import numpy as np\n\n# Traditional: Hardcoded rule\ndef predict_price_hardcoded(sqft):\n    return sqft * 300 + 50000\n\n# ML Paradigm: Learn weights w and bias b from data\n# y = w * x + b\nprint("Machine Learning learns functional mappings y = f(X) automatically from data!")`,
    tryItYourselfPrompt: "Compute predicted house price for 1500 sqft using hardcoded formula 1500 * 300 + 50000.",
    tryItYourselfStarter: `sqft = 1500\nprice = sqft * 300 + 50000\nprint("Price:", price)`,
    tryItYourselfAssertion: "assert price == 500000, 'Price should be 500000!'",
    quickCheckQuestions: [
      {
        question: "How does Machine Learning fundamentally differ from Traditional Software Engineering?",
        options: ["Traditional programming takes explicit rules and data to produce answers; ML takes data and answers to infer rules", "ML requires no data", "ML uses no math"],
        correctIdx: 0,
        explanation: "ML algorithms automatically infer structural parameters and rules directly from empirical training examples."
      }
    ],
    keyTakeaways: [
      "Machine Learning learns patterns from data.",
      "Replaces rigid hardcoded rules with flexible statistical decision boundaries."
    ],
    mentorQuestion: "Why do traditional rule-based programs fail on complex tasks like email spam detection or computer vision?"
  },
  {
    id: "ml_ai_vs_ml_ds",
    title: "2. AI vs. ML vs. Data Science vs. Deep Learning",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Artificial Intelligence, Machine Learning, Deep Learning, and Data Science are closely connected terms that often get mixed up. AI is the broad vision of creating smart machines, ML is the data-driven statistical engine behind it, Deep Learning is a specialized subset using neural networks, and Data Science combines them all with domain problem solving. In this lesson, you will learn how these fields fit together.",
    visualType: "machine_learning",
    visualDescription: "Nested Venn Diagram illustrating AI -> ML -> Deep Learning relationship alongside Data Science overlap.",
    exampleCode: `# Hierarchy Concept:\n# AI (Broadest)\n#  └── Machine Learning\n#       └── Deep Learning (Neural Networks)\nprint("Data Science sits at the intersection of Math, Computer Science, and Domain Knowledge!")`,
    tryItYourselfPrompt: "Print the nested hierarchy from broadest to most narrow.",
    tryItYourselfStarter: `hierarchy = "AI -> ML -> Deep Learning"\nprint(hierarchy)`,
    tryItYourselfAssertion: "assert hierarchy == 'AI -> ML -> Deep Learning', 'Hierarchy correct!'",
    quickCheckQuestions: [
      {
        question: "Which field is a specialized subset of Machine Learning that uses artificial neural networks with many hidden layers?",
        options: ["Data Analytics", "Deep Learning", "SQL Database", "Robotics"],
        correctIdx: 1,
        explanation: "Deep Learning is a subset of ML focused on multi-layer neural network architectures."
      }
    ],
    keyTakeaways: [
      "AI is the overarching discipline.",
      "ML uses statistical methods to learn from data.",
      "Deep Learning uses deep neural networks for unstructured data (images, audio, text)."
    ],
    mentorQuestion: "When is a simple linear ML model preferable over a complex Deep Learning neural network?"
  },
  {
    id: "ml_supervised",
    title: "3. Supervised Learning: Regression vs. Classification",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Supervised Learning is the most common form of Machine Learning, where models learn from historical examples that already contain the correct answers. When the target you want to predict is a continuous number, like a house price, it is called Regression; when predicting a category or label, like spam or not spam, it is called Classification. In this lesson, you will learn how to distinguish between Regression and Classification.",
    visualType: "machine_learning",
    visualDescription: "Supervised Learning Splitter showing Continuous Line (Regression) vs Decision Boundary Wall (Classification).",
    exampleCode: `import numpy as np\n\n# Regression Example: Continuous Target y\nprices = np.array([250000, 320000, 410000]) # Continuous dollars\n\n# Classification Example: Discrete Target y\nis_spam = np.array([0, 1, 0]) # 0=Legit, 1=Spam\n\nprint("Regression target:", type(prices[0]))\nprint("Classification target:", type(is_spam[0]))`,
    tryItYourselfPrompt: "Define problem_type variable as 'Regression' if predicting house price, or 'Classification' if predicting disease presence.",
    tryItYourselfStarter: `task1 = "Regression"\ntask2 = "Classification"\nprint(f"House Price: {task1}, Disease: {task2}")`,
    tryItYourselfAssertion: "assert task1 == 'Regression' and task2 == 'Classification', 'Check task assignments!'",
    quickCheckQuestions: [
      {
        question: "If a model predicts whether a customer will cancel their subscription (Yes/No), what type of ML task is this?",
        options: ["Regression", "Binary Classification", "Unsupervised Clustering", "Reinforcement Learning"],
        correctIdx: 1,
        explanation: "Predicting discrete categorical outcomes (Yes/No) is a Binary Classification task."
      }
    ],
    keyTakeaways: [
      "Supervised learning requires ground-truth target labels $y$.",
      "Regression predicts continuous quantities.",
      "Classification predicts discrete class labels."
    ],
    mentorQuestion: "Can a regression model be converted into a classification model by setting a threshold?"
  },
  {
    id: "ml_unsupervised",
    title: "4. Unsupervised Learning: Clustering & Dimensionality Reduction",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Unsupervised Learning works with raw data that does not come with pre-existing labels or correct answers. Algorithms analyze the features to discover hidden structures on their own, such as grouping similar customers together through clustering or compressing complex data using dimensionality reduction. In this lesson, you will learn the principles and common applications of Unsupervised Learning.",
    visualType: "machine_learning",
    visualDescription: "Unlabeled Point Cloud grouping into distinct K-Means Spatial Clusters.",
    exampleCode: `from sklearn.cluster import KMeans\nimport numpy as np\n\nX = np.array([[1, 2], [1, 4], [10, 2], [10, 4]]) # Unlabeled features X\nkmeans = KMeans(n_clusters=2, random_state=0).fit(X)\nprint("Inferred Cluster Labels:", kmeans.labels_)`,
    tryItYourselfPrompt: "Fit KMeans with n_clusters=2 on 2D point array X.",
    tryItYourselfStarter: `from sklearn.cluster import KMeans\nimport numpy as np\nX = np.array([[1, 1], [2, 2], [8, 8], [9, 9]])\nkm = KMeans(n_clusters=2, random_state=0).fit(X)\nprint("Labels:", km.labels_)`,
    tryItYourselfAssertion: "assert len(set(km.labels_)) == 2, 'Should form 2 distinct cluster labels!'",
    quickCheckQuestions: [
      {
        question: "What distinguishes Unsupervised Learning from Supervised Learning?",
        options: ["Unsupervised learning requires no target ground-truth labels y during training", "Unsupervised learning runs without code", "Unsupervised learning is only for text"],
        correctIdx: 0,
        explanation: "Unsupervised learning discovers intrinsic data structure without external target labels $y$."
      }
    ],
    keyTakeaways: [
      "Unsupervised learning finds hidden patterns in unlabeled feature matrices $X$.",
      "Key tasks include Clustering (K-Means) and Dimensionality Reduction (PCA)."
    ],
    mentorQuestion: "How do recommendation systems combine unsupervised customer segmentation with supervised preference prediction?"
  },
  {
    id: "ml_features_target",
    title: "5. Feature Matrix X & Target Vector y",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "In Machine Learning, your data is organized into an input feature matrix (labeled as uppercase X) and an output target vector (labeled as lowercase y). The features represent the independent variables used to make predictions, while the target contains the outcome you want the model to learn. In this lesson, you will learn how to structure and separate your data into X and y for modeling.",
    visualType: "machine_learning",
    visualDescription: "Scikit-Learn Matrix Layout mapping 2D Feature Table X to 1D Target Column y.",
    exampleCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "sqft": [1000, 1500, 2000],\n    "bedrooms": [2, 3, 4],\n    "price": [300000, 450000, 600000]\n})\n\nX = df[["sqft", "bedrooms"]] # 2D Matrix (DataFrame)\ny = df["price"]            # 1D Vector (Series)\n\nprint("X Shape (2D):", X.shape)\nprint("y Shape (1D):", y.shape)`,
    tryItYourselfPrompt: "Separate DataFrame 'df' into 2D feature matrix X (columns 'a', 'b') and 1D target y (column 'target').",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"a": [1], "b": [2], "target": [10]})\nX = df[["a", "b"]]\ny = df["target"]\nprint("X shape:", X.shape, "y shape:", y.shape)`,
    tryItYourselfAssertion: "assert X.shape == (1, 2) and y.shape == (1,), 'Check X 2D matrix and y 1D vector shapes!'",
    quickCheckQuestions: [
      {
        question: "In scikit-learn convention, why is $X$ capitalized while $y$ is lowercase?",
        options: ["$X$ represents a 2D matrix (uppercase math convention) while $y$ represents a 1D vector (lowercase)", "It is random", "To satisfy Python syntax"],
        correctIdx: 0,
        explanation: "Mathematical linear algebra convention represents 2D matrices with uppercase letters ($X$) and 1D vectors with lowercase letters ($y$)."
      }
    ],
    keyTakeaways: [
      "$X$ is a 2D matrix of predictor features.",
      "$y$ is a 1D vector containing target predictions."
    ],
    mentorQuestion: "What happens if you accidentally include the target column $y$ inside the feature matrix $X$ during model training?"
  },
  {
    id: "ml_train_data",
    title: "6. Training Data & Generalization",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "6 min",
    shortIntro: "Training data consists of the examples your model uses to learn patterns and adjust its internal mathematical settings. The ultimate goal of training is generalization—enabling the model to make accurate predictions on brand-new, unseen data rather than simply memorizing past examples. In this lesson, you will learn what training data is and why generalization is the main objective of Machine Learning.",
    visualType: "machine_learning",
    visualDescription: "Memorization (Rote Lookup) vs Generalization (Abstract Mathematical Pattern) Comparison.",
    exampleCode: `# Generalization concept:\n# A model that memorizes training examples (like a cheat sheet)\n# fails completely when tested on unseen future samples!\nprint("Generalization is the supreme objective of Machine Learning!")`,
    tryItYourselfPrompt: "Print the term describing a model performing well on unseen test data.",
    tryItYourselfStarter: `term = "Generalization"\nprint("Goal:", term)`,
    tryItYourselfAssertion: "assert term == 'Generalization', 'Term should be Generalization!'",
    quickCheckQuestions: [
      {
        question: "Why is memorizing training data insufficient for real-world Machine Learning?",
        options: ["Because models will encounter new, unseen data in production that requires learning abstract underlying patterns", "Memorizing takes too much disk space", "It is illegal"],
        correctIdx: 0,
        explanation: "Production environments supply new, unseen feature combinations that require learned general mappings."
      }
    ],
    keyTakeaways: [
      "Machine learning models must generalize to unseen future instances.",
      "Preventing rote memorization is critical."
    ],
    mentorQuestion: "How does human learning mirror the difference between memorizing flashcards versus understanding core concepts?"
  },
  {
    id: "ml_test_data",
    title: "7. Test Data & Gold Standards",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Test data is a separate set of examples that is kept hidden from the model during both preprocessing and training. By evaluating the model on completely untouched data, you get an honest, unbiased measurement of how well it will perform in the real world. In this lesson, you will learn the role of test data and why preventing data leakage is crucial.",
    visualType: "machine_learning",
    visualDescription: "Locked Test Data Vault metaphor diagram.",
    exampleCode: `# Strict Machine Learning Rule:\n# NEVER fit scalers, imputers, or models on test data!\n# Fit on Train ONLY; Transform on Test.\nprint("Lock test data away until final model evaluation!")`,
    tryItYourselfPrompt: "Print the rule regarding fitting models on test data.",
    tryItYourselfStarter: `rule = "Fit on Train ONLY, transform on Test"\nprint(rule)`,
    tryItYourselfAssertion: "assert rule != '', 'Rule printed!'",
    quickCheckQuestions: [
      {
        question: "When is it permissible to allow a model or preprocessing scaler to look at test data?",
        options: ["Never; touching test data causes Data Leakage and invalidates evaluation", "Always during training", "When sample size is small"],
        correctIdx: 0,
        explanation: "Exposing test data to model fitting causes data leakage, giving unrealistically optimistic evaluation scores."
      }
    ],
    keyTakeaways: [
      "Test data measures true real-world generalization.",
      "Keep test data completely isolated to prevent data leakage."
    ],
    mentorQuestion: "What is Data Leakage, and how does it create false optimism in ML projects?"
  },
  {
    id: "ml_train_test_split",
    title: "8. Train / Test Split Workflow",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "The train-test split is the standard workflow used to partition your dataset into separate portions for learning and evaluation, typically an 80/20 split. Using tools like scikit-learn's train_test_split function ensures that your model is tested fairly on data it has never seen before. In this lesson, you will learn how to split your datasets properly and maintain reproducibility.",
    visualType: "machine_learning",
    visualDescription: "Train/Test Partitioning Slider showing 80% Train vs 20% Test split.",
    exampleCode: `from sklearn.model_selection import train_test_split\nimport numpy as np\n\nX = np.arange(20).reshape(10, 2)\ny = np.arange(10)\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint("X_train shape:", X_train.shape)\nprint("X_test shape:", X_test.shape)`,
    tryItYourselfPrompt: "Perform train_test_split on X and y with test_size=0.25 and random_state=42.",
    tryItYourselfStarter: `from sklearn.model_selection import train_test_split\nimport numpy as np\nX = np.arange(40).reshape(20, 2)\ny = np.arange(20)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\nprint("Test rows:", len(X_test))`,
    tryItYourselfAssertion: "assert len(X_test) == 5, 'Test rows should equal 5 (25% of 20)!'",
    quickCheckQuestions: [
      {
        question: "Why do we pass a fixed `random_state` seed parameter (e.g. `random_state=42`) to `train_test_split`?",
        options: ["To ensure reproducible random splits across code executions", "To improve model accuracy", "To speed up processing"],
        correctIdx: 0,
        explanation: "Setting `random_state` guarantees reproducible data splits across repeated runs."
      }
    ],
    keyTakeaways: [
      "Partition data into Train (80%) and Test (20%) subsets.",
      "Use `random_state` for reproducible splits."
    ],
    mentorQuestion: "Why is stratified sampling (`stratify=y`) crucial when performing train/test splits on imbalanced classification datasets?"
  },
  {
    id: "ml_model_training",
    title: "9. Model Training (`.fit()`)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Model training is the step where an algorithm inspects your training data and optimizes its internal parameters to minimize mistakes. In Python's scikit-learn library, this entire learning process is triggered with a single standard method call: .fit(). In this lesson, you will learn what happens behind the scenes during model fitting and how algorithms learn from data.",
    visualType: "machine_learning",
    visualDescription: "Loss Function Optimization Curve showing gradient descent weight updates during .fit().",
    exampleCode: `from sklearn.linear_model import LinearRegression\nimport numpy as np\n\nX_train = np.array([[1], [2], [3], [4]])\ny_train = np.array([3, 5, 7, 9]) # y = 2x + 1\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\n\nprint("Learned Slope (w):", model.coef_[0])\nprint("Learned Intercept (b):", model.intercept_)`,
    tryItYourselfPrompt: "Fit a LinearRegression model on X_train=[[1], [2]] and y_train=[2, 4].",
    tryItYourselfStarter: `from sklearn.linear_model import LinearRegression\nimport numpy as np\nX_train = np.array([[1], [2]])\ny_train = np.array([2, 4])\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint("Slope:", model.coef_[0])`,
    tryItYourselfAssertion: "assert round(model.coef_[0], 1) == 2.0, 'Learned slope should be 2.0!'",
    quickCheckQuestions: [
      {
        question: "What scikit-learn method triggers algorithm training and parameter fitting on training data?",
        options: [".train()", ".fit()", ".learn()", ".run()"],
        correctIdx: 1,
        explanation: "`.fit(X, y)` is scikit-learn's universal API call to train models."
      }
    ],
    keyTakeaways: [
      "Scikit-learn uses a unified API: instantiate model, call `.fit(X, y)`.",
      "During fitting, internal weights and decision parameters update automatically."
    ],
    mentorQuestion: "What mathematical loss metric does linear regression minimize during model fitting?"
  },
  {
    id: "ml_predictions",
    title: "10. Making Predictions (`.predict()`)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Once a model has been trained, making predictions on new data is as simple as calling the .predict() method. The model applies its learned weights and formulas to the new input features to output forecasted target values. In this lesson, you will learn how to feed new data into a trained model and inspect its predictions.",
    visualType: "machine_learning",
    visualDescription: "Predict Pipeline feeding 2D unseen features into trained model weights to produce y_pred.",
    exampleCode: `from sklearn.linear_model import LinearRegression\nimport numpy as np\n\nX_train = np.array([[1], [2], [3]])\ny_train = np.array([2, 4, 6])\n\nmodel = LinearRegression().fit(X_train, y_train)\n\n# Predict for unseen X_test = 5\ny_pred = model.predict([[5]])\nprint("Prediction for X=5:", y_pred[0])`,
    tryItYourselfPrompt: "Predict target value for X_test = [[10]] using fitted model.",
    tryItYourselfStarter: `from sklearn.linear_model import LinearRegression\nimport numpy as np\nmodel = LinearRegression().fit([[1], [2]], [10, 20])\ny_pred = model.predict([[10]])\nprint("Predicted for X=10:", y_pred[0])`,
    tryItYourselfAssertion: "assert round(y_pred[0], 1) == 100.0, 'Prediction should equal 100.0!'",
    quickCheckQuestions: [
      {
        question: "What scikit-learn method generates target predictions for unseen feature inputs?",
        options: [".predict()", ".forecast()", ".evaluate()", ".output()"],
        correctIdx: 0,
        explanation: "`.predict(X)` evaluates trained models against feature matrices."
      }
    ],
    keyTakeaways: [
      "Call `.predict(X_test)` to generate predictions.",
      "Features passed to `.predict()` must match the exact columns and preprocessing used during `.fit()`."
    ],
    mentorQuestion: "How does `predict_proba()` differ from standard `predict()` in classification models?"
  },
  {
    id: "ml_overfitting",
    title: "11. Overfitting (High Variance)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Overfitting occurs when a machine learning model becomes too complex and memorizes random noise or quirks in the training data. While it may achieve a perfect score on the training set, it fails to perform well on new, unseen test data. In this lesson, you will learn how to detect overfitting, understand high variance, and apply techniques to keep your models balanced.",
    visualType: "machine_learning",
    visualDescription: "Overfitted High-Degree Polynomial Curve tracing noisy data points vs True Trend.",
    exampleCode: `# Overfitting indicator:\n# Train Accuracy = 99.8%\n# Test Accuracy  = 54.2%\nprint("High discrepancy between train and test performance signals OVERFITTING!")`,
    tryItYourselfPrompt: "Print the problem indicated by Train Score = 99% and Test Score = 50%.",
    tryItYourselfStarter: `problem = "Overfitting"\nprint("Problem:", problem)`,
    tryItYourselfAssertion: "assert problem == 'Overfitting', 'Problem is Overfitting!'",
    quickCheckQuestions: [
      {
        question: "What classic symptom signals that a model is overfitted?",
        options: ["Perfect performance on training data paired with poor performance on test data", "Equal low performance on both train and test data", "Fast execution"],
        correctIdx: 0,
        explanation: "Overfitting memorizes training noise, resulting in poor test set generalization."
      }
    ],
    keyTakeaways: [
      "Overfitting = High Variance (model is overly complex).",
      "Remedies: simplify model, add regularization, gather more training data, or prune trees."
    ],
    mentorQuestion: "How does adding $L2$ Ridge regularization penalty prevent overfitted model coefficients?"
  },
  {
    id: "ml_underfitting",
    title: "12. Underfitting (High Bias)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Underfitting happens when a model is too simple to capture the true underlying trends in your dataset, resulting in poor performance on both training and test data. For example, using a simple straight line to model a complex curved relationship leads to high bias. In this lesson, you will learn how to identify underfitting and improve model capacity.",
    visualType: "machine_learning",
    visualDescription: "Underfitted Flat Line failing to capture parabolic dataset curves.",
    exampleCode: `# Underfitting indicator:\n# Train Accuracy = 52.0%\n# Test Accuracy  = 51.5%\nprint("Low accuracy on BOTH train AND test datasets signals UNDERFITTING!")`,
    tryItYourselfPrompt: "Print the term for a model that performs poorly on both train and test data.",
    tryItYourselfStarter: `term = "Underfitting"\nprint("Term:", term)`,
    tryItYourselfAssertion: "assert term == 'Underfitting', 'Term is Underfitting!'",
    quickCheckQuestions: [
      {
        question: "What symptom characterizes an underfitted Machine Learning model?",
        options: ["High accuracy on train, low on test", "Poor performance on BOTH training and testing datasets due to excessive model simplicity", "Zero loss"],
        correctIdx: 1,
        explanation: "Underfitted models lack sufficient complexity to fit underlying training relationships."
      }
    ],
    keyTakeaways: [
      "Underfitting = High Bias (model is overly simple).",
      "Remedies: select more complex algorithms, engineer richer features, reduce regularization."
    ],
    mentorQuestion: "Why will fitting a linear regression model to a complex non-linear dataset cause underfitting?"
  },
  {
    id: "ml_bias_variance",
    title: "13. The Bias-Variance Tradeoff",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "The Bias-Variance Tradeoff represents the fundamental balancing act in Machine Learning between model simplicity and model complexity. High bias leads to underfitting, while high variance leads to overfitting; finding the sweet spot between the two minimizes overall prediction error. In this lesson, you will learn how to balance bias and variance to build reliable models.",
    visualType: "machine_learning",
    visualDescription: "Classic U-Shaped Total Error Curve plotting Bias^2, Variance, and Total Error minimum.",
    exampleCode: `# Bias-Variance Tradeoff:\n# High Bias -> Underfitting (Simple model)\n# High Variance -> Overfitting (Complex model)\n# Sweet Spot -> Minimal Total Generalization Error\nprint("The ML goal is finding the optimal model complexity balance!")`,
    tryItYourselfPrompt: "Print the 2 error components in the Bias-Variance Tradeoff.",
    tryItYourselfStarter: `e1, e2 = "Bias", "Variance"\nprint(f"Tradeoff between {e1} and {e2}")`,
    tryItYourselfAssertion: "assert e1 == 'Bias' and e2 == 'Variance', 'Check error components!'",
    quickCheckQuestions: [
      {
        question: "As model complexity increases (e.g. higher decision tree depth), what happens to Bias and Variance?",
        options: ["Bias decreases while Variance increases", "Bias increases while Variance decreases", "Both stay constant"],
        correctIdx: 0,
        explanation: "Increasing complexity reduces Underfitting Bias but raises Overfitting Variance."
      }
    ],
    keyTakeaways: [
      "Total Error = $\text{Bias}^2 + \text{Variance} + \text{Noise}$.",
      "Model tuning seeks the sweet spot minimizing overall generalization error."
    ],
    mentorQuestion: "How do ensemble techniques like Random Forests reduce variance without increasing bias?"
  },
  {
    id: "ml_cross_validation",
    title: "14. Cross-Validation (K-Fold)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "K-Fold Cross-Validation provides a more reliable evaluation method by splitting your training data into multiple rotating folds and evaluating the model across all of them. This technique ensures that every single data point is used for both training and validation, reducing the risk of a lucky or unlucky split. In this lesson, you will learn how to set up and interpret K-Fold Cross-Validation.",
    visualType: "machine_learning",
    visualDescription: "5-Fold Cross-Validation Grid showing rotating train/validation fold blocks.",
    exampleCode: `from sklearn.model_selection import cross_val_score\nfrom sklearn.linear_model import LinearRegression\nimport numpy as np\n\nX = np.arange(100).reshape(50, 2)\ny = np.arange(50)\n\nscores = cross_val_score(LinearRegression(), X, y, cv=5)\nprint("5-Fold R^2 Scores:", scores)\nprint(f"Mean CV Score: {scores.mean():.4f}")`,
    tryItYourselfPrompt: "Run 5-Fold cross_val_score for LinearRegression on dummy data X, y.",
    tryItYourselfStarter: `from sklearn.model_selection import cross_val_score\nfrom sklearn.linear_model import LinearRegression\nimport numpy as np\nX = np.random.randn(20, 2)\ny = np.random.randn(20)\nscores = cross_val_score(LinearRegression(), X, y, cv=5)\nprint("Mean score:", scores.mean())`,
    tryItYourselfAssertion: "assert len(scores) == 5, 'Should return 5 fold scores!'",
    quickCheckQuestions: [
      {
        question: "What is the key advantage of K-Fold Cross-Validation over a single train/test split?",
        options: ["It tests the model on ALL training data across rotating folds, reducing evaluation variance", "It eliminates the need for test data", "It runs faster"],
        correctIdx: 0,
        explanation: "K-Fold uses every data point for both training and validation across $K$ folds, yielding robust performance estimates."
      }
    ],
    keyTakeaways: [
      "K-Fold Cross-Validation provides stable, robust validation metrics.",
      "Calculates mean performance score across $K$ rotating folds."
    ],
    mentorQuestion: "When should Stratified K-Fold cross-validation be used instead of standard K-Fold?"
  },
  {
    id: "ml_workflow",
    title: "15. End-to-End Machine Learning Workflow",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Fundamentals",
    level: "Advanced",
    duration: "9 min",
    shortIntro: "An end-to-end Machine Learning project follows a structured lifecycle from understanding the initial business problem to final model deployment. While choosing algorithms is exciting, most time is spent on exploring data, cleaning messy records, and engineering meaningful features. In this lesson, you will learn the complete step-by-step workflow followed by professional data scientists.",
    visualType: "machine_learning",
    visualDescription: "Complete End-to-End Machine Learning Lifecycle Pipeline Flowchart.",
    exampleCode: `# Full ML Lifecycle Steps:\nsteps = [\n    "1. Define Business Problem",\n    "2. Data Ingestion & EDA",\n    "3. Cleaning & Preprocessing",\n    "4. Feature Engineering",\n    "5. Train/Test Partitioning",\n    "6. Model Fitting & CV Tuning",\n    "7. Metric Evaluation",\n    "8. Production Deployment"\n]\nfor s in steps:\n    print(s)`,
    tryItYourselfPrompt: "Print the total step count of the ML Lifecycle pipeline.",
    tryItYourselfStarter: `steps_count = 8\nprint("Total pipeline steps:", steps_count)`,
    tryItYourselfAssertion: "assert steps_count == 8, 'Pipeline steps count should be 8!'",
    quickCheckQuestions: [
      {
        question: "In a real-world enterprise ML project, where do data scientists spend up to 80% of their development time?",
        options: ["Running .fit() code", "Data Ingestion, Data Cleaning, EDA, and Feature Engineering", "Choosing color palettes"],
        correctIdx: 1,
        explanation: "Data cleaning, preprocessing, and feature engineering account for up to 80% of ML development time."
      }
    ],
    keyTakeaways: [
      "Building production ML systems requires structured lifecycle pipelines.",
      "Data preprocessing quality directly determines model performance ceiling ('Garbage In, Garbage Out')."
    ],
    mentorQuestion: "Why is 'Garbage In, Garbage Out' the most important foundational rule in applied Machine Learning?"
  }
];
