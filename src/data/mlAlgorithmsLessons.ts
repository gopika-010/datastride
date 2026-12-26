import { Lesson } from "../types/lessonTypes";

export const mlAlgorithmsLessons: Lesson[] = [
  {
    id: "ml_linear_reg",
    title: "1. Linear Regression",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Linear Regression is one of the most fundamental algorithms in machine learning, used to predict continuous numeric outcomes like housing prices or sales revenue. It works by finding the straight line of best fit that minimizes the difference between actual data points and predictions. In this lesson, you will learn how Linear Regression calculates relationships and how to interpret its coefficients.",
    visualType: "machine_learning",
    visualDescription: "Interactive 2D Linear Regression Trend Line fitting data points with residual errors.",
    exampleCode: `from sklearn.linear_model import LinearRegression\nimport numpy as np\n\nX = np.array([[1000], [1500], [2000]])\ny = np.array([300000, 420000, 550000])\n\nmodel = LinearRegression().fit(X, y)\nprint(f"Equation: y = {model.coef_[0]:.2f} * x + {model.intercept_:.2f}")`,
    tryItYourselfPrompt: "Fit LinearRegression on X=[[1], [2], [3]] and y=[10, 20, 30].",
    tryItYourselfStarter: `from sklearn.linear_model import LinearRegression\nimport numpy as np\nmodel = LinearRegression().fit([[1], [2], [3]], [10, 20, 30])\nprint("Coef:", model.coef_[0])`,
    tryItYourselfAssertion: "assert round(model.coef_[0], 1) == 10.0, 'Coef should be 10.0!'",
    quickCheckQuestions: [
      {
        question: "What loss function does Ordinary Least Squares (OLS) Linear Regression minimize during model training?",
        options: ["Mean Absolute Error", "Sum of Squared Residuals (Errors)", "Log Loss", "Gini Impurity"],
        correctIdx: 1,
        explanation: "OLS minimizes the sum of squared vertical residual distances between observed points and the fitted line."
      }
    ],
    keyTakeaways: [
      "Linear Regression models continuous targets $y$ using linear weight equations.",
      "Fast, highly interpretable baseline algorithm."
    ],
    mentorQuestion: "How do you interpret a linear regression coefficient $w_1 = +2500$ for feature 'bedrooms'?"
  },
  {
    id: "ml_logistic_reg",
    title: "2. Logistic Regression",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Despite its name, Logistic Regression is a classification algorithm used to predict categorical outcomes like whether an email is spam or whether a customer will churn. It uses a mathematical S-shaped curve called the Sigmoid function to convert raw scores into probabilities between 0% and 100%. In this lesson, you will learn how Logistic Regression turns probability scores into binary class decisions.",
    visualType: "machine_learning",
    visualDescription: "S-Shaped Sigmoid Curve Mapping Linear Scores z to Probabilities [0, 1].",
    exampleCode: `from sklearn.linear_model import LogisticRegression\nimport numpy as np\n\nX = np.array([[1], [2], [10], [12]])\ny = np.array([0, 0, 1, 1])\n\nmodel = LogisticRegression().fit(X, y)\nprob = model.predict_proba([[5]])[0, 1]\nprint(f"P(y=1 | X=5): {prob:.4f}")`,
    tryItYourselfPrompt: "Fit LogisticRegression on X=[[1], [10]] and y=[0, 1], then predict_proba for [[5]].",
    tryItYourselfStarter: `from sklearn.linear_model import LogisticRegression\nimport numpy as np\nmodel = LogisticRegression().fit([[1], [10]], [0, 1])\nprobs = model.predict_proba([[5]])\nprint("Probabilities:", probs)`,
    tryItYourselfAssertion: "assert probs.shape == (1, 2), 'Predict proba output should have shape (1, 2)!'",
    quickCheckQuestions: [
      {
        question: "Why can standard Linear Regression NOT be used directly for Binary Classification?",
        options: ["Linear outputs are unconstrained and can predict negative numbers or values > 1.0", "Linear regression is too slow", "Linear regression only takes strings"],
        correctIdx: 0,
        explanation: "Linear outputs exceed valid $[0, 1]$ probability bounds; Sigmoid functions constrain outputs to valid probabilities."
      }
    ],
    keyTakeaways: [
      "Logistic Regression uses the Sigmoid function to output classification probabilities.",
      "Uses Decision Thresholds (default 0.5) to convert probabilities into binary class predictions."
    ],
    mentorQuestion: "How does changing the classification decision threshold from 0.5 down to 0.2 impact Precision and Recall?"
  },
  {
    id: "ml_knn",
    title: "3. K-Nearest Neighbors (KNN)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "K-Nearest Neighbors (KNN) is an intuitive algorithm that classifies new data points based on what its closest neighbors in the feature space look like. By calculating geometric distances to nearby data points, KNN assigns whichever label is most common among the top K nearest examples. In this lesson, you will learn how KNN measures distance and why feature scaling is critical for its accuracy.",
    visualType: "machine_learning",
    visualDescription: "2D Distance Map displaying Euclidean Radius bounds for K=3 and K=5 neighbors.",
    exampleCode: `from sklearn.neighbors import KNeighborsClassifier\nimport numpy as np\n\nX = np.array([[1, 1], [1, 2], [5, 5], [6, 5]])\ny = np.array([0, 0, 1, 1])\n\nknn = KNeighborsClassifier(n_neighbors=3).fit(X, y)\npred = knn.predict([[2, 2]])\nprint("KNN Prediction for [2, 2]:", pred[0])`,
    tryItYourselfPrompt: "Fit KNeighborsClassifier(n_neighbors=1) on X=[[0], [10]], y=[0, 1] and predict for [[2]].",
    tryItYourselfStarter: `from sklearn.neighbors import KNeighborsClassifier\nimport numpy as np\nknn = KNeighborsClassifier(n_neighbors=1).fit([[0], [10]], [0, 1])\npred = knn.predict([[2]])\nprint("Pred:", pred[0])`,
    tryItYourselfAssertion: "assert pred[0] == 0, 'Prediction for 2 should be class 0!'",
    quickCheckQuestions: [
      {
        question: "Why is Feature Scaling (e.g., StandardScaler) MANDATORY prior to running KNN?",
        options: ["Because KNN relies on distance metrics (Euclidean); unscaled large feature values dominate distance calculations", "KNN fails on floats", "Scaling speeds up python"],
        correctIdx: 0,
        explanation: "Distance calculations are heavily distorted if one feature range ($0-100,000$) dwarfs another ($0-1$)."
      }
    ],
    keyTakeaways: [
      "KNN assigns labels based on majority vote of $K$ nearest neighbors.",
      "Requires feature scaling due to Euclidean distance sensitivity."
    ],
    mentorQuestion: "What happens to KNN model complexity and decision boundary smoothness when $K=1$ versus $K=100$?"
  },
  {
    id: "ml_decision_tree",
    title: "4. Decision Trees",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "Decision Trees make predictions by breaking down complex datasets into a series of simple yes-or-no questions based on feature values. Because each split mimics human decision-making, Decision Trees are transparent, easy to interpret, and require minimal data preprocessing. In this lesson, you will learn how Decision Trees choose their split criteria and how to prevent them from overfitting.",
    visualType: "machine_learning",
    visualDescription: "Decision Tree Flowchart mapping Root Node -> Internal Decision Splits -> Leaf Node Predictions.",
    exampleCode: `from sklearn.tree import DecisionTreeClassifier\nimport numpy as np\n\nX = np.array([[25, 50], [45, 80], [20, 20], [50, 30]]) # Age, Income\ny = np.array([0, 1, 0, 1])\n\ntree = DecisionTreeClassifier(max_depth=2).fit(X, y)\nprint("Tree trained with max_depth=2!")`,
    tryItYourselfPrompt: "Fit a DecisionTreeClassifier with max_depth=2 on dummy data.",
    tryItYourselfStarter: `from sklearn.tree import DecisionTreeClassifier\nimport numpy as np\nclf = DecisionTreeClassifier(max_depth=2).fit([[1], [2], [3], [4]], [0, 0, 1, 1])\nprint("Depth:", clf.get_depth())`,
    tryItYourselfAssertion: "assert clf.get_depth() <= 2, 'Depth should be <= 2!'",
    quickCheckQuestions: [
      {
        question: "What metric measures the node impurity frequency in decision tree split optimization?",
        options: ["Gini Impurity / Entropy", "Mean Squared Error", "Euclidean Distance", "Log Likelihood"],
        correctIdx: 0,
        explanation: "Decision trees evaluate Gini Impurity or Entropy to select split thresholds that maximize information gain."
      }
    ],
    keyTakeaways: [
      "Decision trees partition feature space into interpretable conditional rules.",
      "Unconstrained trees overfit easily; constrain depth using `max_depth`."
    ],
    mentorQuestion: "Why are decision trees unaffected by feature scaling or monotonic feature transformations?"
  },
  {
    id: "ml_random_forest",
    title: "5. Random Forests (Ensemble Learning)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Random Forest is an ensemble learning method that combines the predictions of dozens or hundreds of individual decision trees to make a collective, highly accurate prediction. By training diverse trees on randomized subsets of data and features, it dramatically reduces errors and prevents overfitting. In this lesson, you will learn how Random Forests leverage the wisdom of crowds to achieve superior performance.",
    visualType: "machine_learning",
    visualDescription: "Ensemble Forest Architecture Diagram aggregating 100 Tree Votes into Final Majority Prediction.",
    exampleCode: `from sklearn.ensemble import RandomForestClassifier\nimport numpy as np\n\nX = np.random.randn(100, 4)\ny = np.random.randint(0, 2, 100)\n\nrf = RandomForestClassifier(n_estimators=50, random_state=42).fit(X, y)\nprint("Random Forest accuracy on train:", rf.score(X, y))`,
    tryItYourselfPrompt: "Fit RandomForestClassifier with n_estimators=10 on X, y.",
    tryItYourselfStarter: `from sklearn.ensemble import RandomForestClassifier\nimport numpy as np\nX = np.random.randn(20, 2)\ny = np.random.randint(0, 2, 20)\nrf = RandomForestClassifier(n_estimators=10, random_state=42).fit(X, y)\nprint("Tree count:", len(rf.estimators_))`,
    tryItYourselfAssertion: "assert len(rf.estimators_) == 10, 'Tree count should be 10!'",
    quickCheckQuestions: [
      {
        question: "What two randomizing mechanisms make Random Forests far more robust against overfitting than single decision trees?",
        options: ["Bootstrap aggregating (bagging data rows) AND selecting random feature subsets at every split", "Gradient descent and momentum", "Neural activations"],
        correctIdx: 0,
        explanation: "Bagging data samples and selecting random feature subsets de-correlate individual trees, drastically reducing variance."
      }
    ],
    keyTakeaways: [
      "Random Forests combine multiple decision trees to reduce variance and prevent overfitting.",
      "Provides out-of-the-box Feature Importance scores (`feature_importances_`)."
    ],
    mentorQuestion: "How does the 'Wisdom of the Crowds' statistical principle explain why Random Forest outperforms single decision trees?"
  },
  {
    id: "ml_naive_bayes",
    title: "6. Naive Bayes",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Naive Bayes is a fast probabilistic classifier based on Bayes' Theorem that calculates the likelihood of an outcome given observed evidence. It is called naive because it assumes all input features are completely independent of one another, which makes calculations lightning-fast. In this lesson, you will learn why Naive Bayes is widely used for text classification, spam filtering, and sentiment analysis.",
    visualType: "machine_learning",
    visualDescription: "Bayes Theorem Probabilistic Calculation Pipeline mapping priors to posteriors.",
    exampleCode: `from sklearn.naive_bayes import MultinomialNB\nimport numpy as np\n\n# Word count feature vectors\nX = np.array([[2, 0, 1], [0, 3, 0], [1, 1, 0]])\ny = np.array([0, 1, 0]) # 0=Spam, 1=Ham\n\nnb = MultinomialNB().fit(X, y)\nprint("Naive Bayes fitted successfully!")`,
    tryItYourselfPrompt: "Fit MultinomialNB on X=[[1, 0], [0, 1]], y=[0, 1].",
    tryItYourselfStarter: `from sklearn.naive_bayes import MultinomialNB\nimport numpy as np\nnb = MultinomialNB().fit([[1, 0], [0, 1]], [0, 1])\npred = nb.predict([[1, 0]])\nprint("Prediction:", pred[0])`,
    tryItYourselfAssertion: "assert pred[0] == 0, 'Prediction should be class 0!'",
    quickCheckQuestions: [
      {
        question: "What is the 'naive' assumption made by the Naive Bayes algorithm?",
        options: ["That all predictor features are mutually independent given the target class label", "That data is normal", "That data is linear"],
        correctIdx: 0,
        explanation: "It assumes feature independence, which simplifies conditional probability calculations dramatically."
      }
    ],
    keyTakeaways: [
      "Fast, lightweight probabilistic classifier based on Bayes' Theorem.",
      "Standard benchmark model for text spam detection and sentiment analysis."
    ],
    mentorQuestion: "Why does Naive Bayes work remarkably well in text processing even though word independence is rarely true in human language?"
  },
  {
    id: "ml_kmeans",
    title: "7. K-Means Clustering",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "K-Means is a popular unsupervised clustering algorithm that automatically groups unlabeled data points into K distinct clusters based on spatial proximity. It iteratively adjusts central points called centroids until each data point belongs to the cluster with the closest center. In this lesson, you will learn how K-Means discovers natural groupings in customer or behavioral datasets.",
    visualType: "machine_learning",
    visualDescription: "Iterative K-Means Centroid Convergence Animation mapping cluster assignment steps.",
    exampleCode: `from sklearn.cluster import KMeans\nimport numpy as np\n\nX = np.array([[1, 2], [1, 4], [10, 2], [10, 4]])\nkmeans = KMeans(n_clusters=2, random_state=42).fit(X)\nprint("Centroids:\\n", kmeans.cluster_centers_)`,
    tryItYourselfPrompt: "Fit KMeans with n_clusters=2 and print cluster_centers_.",
    tryItYourselfStarter: `from sklearn.cluster import KMeans\nimport numpy as np\nkm = KMeans(n_clusters=2, random_state=42).fit([[0, 0], [10, 10]])\nprint("Centroids:", km.cluster_centers_)`,
    tryItYourselfAssertion: "assert km.cluster_centers_.shape == (2, 2), 'Centroids shape should be (2, 2)!'",
    quickCheckQuestions: [
      {
        question: "How do data scientists select the optimal number of clusters $K$ in K-Means?",
        options: ["Elbow Method (plotting Inertia vs K) and Silhouette Score analysis", "Random guess", "Always set K=10"],
        correctIdx: 0,
        explanation: "The Elbow Method locates the inflection point where adding more clusters yields diminishing returns in inertia reduction."
      }
    ],
    keyTakeaways: [
      "Iteratively assigns data points to nearest centroid and updates centroid locations.",
      "Determine optimal $K$ using Elbow plots and Silhouette scores."
    ],
    mentorQuestion: "Why is K-Means sensitive to initial random centroid placement, and how does K-Means++ solve this?"
  },
  {
    id: "ml_pca",
    title: "8. Principal Component Analysis (PCA)",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Principal Component Analysis (PCA) is an unsupervised technique used to simplify complex datasets with many correlated features into a smaller set of uncorrelated components. By capturing the majority of information in fewer dimensions, PCA makes high-dimensional data easier to visualize and faster to process. In this lesson, you will learn how PCA compresses dimensions while preserving data variance.",
    visualType: "machine_learning",
    visualDescription: "Eigenvector Axis Rotation Projecting 3D Point Clouds onto 2D Principal Planes.",
    exampleCode: `from sklearn.decomposition import PCA\nimport numpy as np\n\nX = np.random.randn(100, 5) # 5 features\npca = PCA(n_components=2).fit(X)\nX_reduced = pca.transform(X)\n\nprint("Original Shape:", X.shape)\nprint("Reduced Shape:", X_reduced.shape)\nprint("Explained Variance Ratio:", pca.explained_variance_ratio_)`,
    tryItYourselfPrompt: "Fit PCA(n_components=2) on 4D dummy array X and transform into X_red.",
    tryItYourselfStarter: `from sklearn.decomposition import PCA\nimport numpy as np\nX = np.random.randn(20, 4)\npca = PCA(n_components=2)\nX_red = pca.fit_transform(X)\nprint("Reduced shape:", X_red.shape)`,
    tryItYourselfAssertion: "assert X_red.shape == (20, 2), 'Reduced shape should be (20, 2)!'",
    quickCheckQuestions: [
      {
        question: "What is the primary mathematical objective of Principal Component Analysis (PCA)?",
        options: ["To project high-dimensional data onto lower-dimensional orthogonal axes while maximizing preserved variance", "To predict target y", "To impute missing data"],
        correctIdx: 0,
        explanation: "PCA compresses feature space dimensions while preserving as much data variance as possible."
      }
    ],
    keyTakeaways: [
      "PCA reduces feature dimensions to eliminate multicollinearity and compress space.",
      "Principal components are orthogonal (uncorrelated) linear combinations of original features."
    ],
    mentorQuestion: "Why must features be standardized (`StandardScaler`) prior to applying PCA?"
  },
  {
    id: "ml_algo_choice",
    title: "9. Algorithm Selection Guide",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Advanced",
    duration: "7 min",
    shortIntro: "Selecting the most suitable machine learning algorithm depends on your dataset size, the type of target you are predicting, and business constraints like interpretability or speed. Because no single algorithm is best for every problem, data scientists evaluate trade-offs between simple transparent models and complex high-accuracy models. In this lesson, you will learn a structured framework for choosing the right algorithm.",
    visualType: "machine_learning",
    visualDescription: "Interactive Algorithm Selection Decision Tree Flowchart.",
    exampleCode: `# Selection Criteria:\n# 1. Need maximum interpretability -> Linear / Logistic Regression or Single Decision Tree\n# 2. Tabular data best performance -> Random Forest / XGBoost\n# 3. Text NLP classification -> Naive Bayes / Linear SVM\n# 4. Unlabeled grouping -> K-Means / DBSCAN\nprint("Select algorithm based on data size, target type, and business constraints!")`,
    tryItYourselfPrompt: "Print the recommended model for tabular data requiring high accuracy.",
    tryItYourselfStarter: `rec = "Random Forest / Gradient Boosting"\nprint("Recommended:", rec)`,
    tryItYourselfAssertion: "assert rec != '', 'Recommendation printed!'",
    quickCheckQuestions: [
      {
        question: "Which algorithm family consistently achieves state-of-the-art performance on structured tabular business datasets?",
        options: ["Ensemble Tree Methods (Random Forests, Gradient Boosting / XGBoost)", "Unstacked Perceptrons", "Naive Bayes"],
        correctIdx: 0,
        explanation: "Tree ensembles handle tabular features, non-linear boundaries, missing values, and mixed scales exceptionally well."
      }
    ],
    keyTakeaways: [
      "No single algorithm dominates all problems ('No Free Lunch Theorem').",
      "Balance predictive performance against model interpretability requirements."
    ],
    mentorQuestion: "How does the 'No Free Lunch Theorem' shape practical machine learning benchmark workflows?"
  },
  {
    id: "ml_algo_challenge",
    title: "10. Model Comparison Challenge",
    group: "Data Science",
    category: "Data Science",
    topicName: "ML Algorithms",
    level: "Advanced",
    duration: "10 min",
    shortIntro: "In this hands-on comparison challenge, you will put your algorithm knowledge to the test by benchmarking multiple models on the same classification dataset. You will compare Logistic Regression, Decision Trees, and Random Forests using cross-validation to see how their accuracy and stability differ. By completing this challenge, you will learn how to systematically choose a winning model.",
    visualType: "machine_learning",
    visualDescription: "Multi-Model Benchmark Performance Comparison Bar Chart.",
    exampleCode: `from sklearn.datasets import make_classification\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\nX, y = make_classification(n_samples=200, n_features=5, random_state=42)\n\nmodels = {\n    "Logistic Regression": LogisticRegression(),\n    "Decision Tree": DecisionTreeClassifier(max_depth=3),\n    "Random Forest": RandomForestClassifier(n_estimators=20, random_state=42)\n}\n\nfor name, model in models.items():\n    score = cross_val_score(model, X, y, cv=3).mean()\n    print(f"{name} 3-Fold CV Accuracy: {score:.4f}")`,
    tryItYourselfPrompt: "Benchmark models on synthetic classification data and print scores.",
    tryItYourselfStarter: `from sklearn.datasets import make_classification\nfrom sklearn.linear_model import LogisticRegression\nX, y = make_classification(n_samples=50, random_state=42)\nscore = LogisticRegression().fit(X, y).score(X, y)\nprint("Logistic Regression Score:", score)`,
    tryItYourselfAssertion: "assert score > 0.5, 'Score should exceed 0.5!'",
    quickCheckQuestions: [
      {
        question: "Why should model comparison benchmarks be evaluated using Cross-Validation rather than a single train/test split?",
        options: ["Cross-validation averages evaluation across multiple folds, eliminating split-luck bias", "It runs faster", "It eliminates code errors"],
        correctIdx: 0,
        explanation: "Cross-validation provides stable, variance-reduced metrics across representative data partitions."
      }
    ],
    keyTakeaways: [
      "Systematically benchmark multiple algorithm candidates using cross-validation.",
      "Select final models considering accuracy, speed, and deployment complexity."
    ],
    mentorQuestion: "When might an enterprise choose a slightly less accurate model if it offers 100x faster inference speed?"
  }
];
