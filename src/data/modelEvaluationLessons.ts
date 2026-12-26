import { Lesson } from "../types/lessonTypes";

export const modelEvaluationLessons: Lesson[] = [
  {
    id: "eval_importance",
    title: "1. Why Model Evaluation Matters",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Model evaluation is the process of testing how well your machine learning model performs on brand-new, unseen data before deploying it. Without proper evaluation, a model might look completely accurate on paper simply because it memorized the training examples. In this lesson, you will learn why evaluation is essential and how to avoid common pitfalls like test data contamination.",
    visualType: "model_evaluation",
    visualDescription: "Model Verification Gate contrasting training loss against real-world test evaluation metrics.",
    exampleCode: `# Model Evaluation Principle:\n# Never deploy models based on high training accuracy alone!\n# Always validate metrics against held-out test data.\nprint("Model evaluation validates real-world performance readiness!")`,
    tryItYourselfPrompt: "Print the phrase describing the objective of model evaluation.",
    tryItYourselfStarter: `objective = "Validate real-world performance readiness"\nprint(objective)`,
    tryItYourselfAssertion: "assert objective != '', 'Objective printed!'",
    quickCheckQuestions: [
      {
        question: "Why is evaluating models on held-out test data mandatory before deployment?",
        options: ["To detect overfitting and verify generalization performance on unseen real-world inputs", "To erase test data", "To format output text"],
        correctIdx: 0,
        explanation: "Test set evaluation reveals whether the model learned generalizable patterns or merely memorized training noise."
      }
    ],
    keyTakeaways: [
      "Rigorous model evaluation guarantees reliability.",
      "Select evaluation metrics aligned directly with business domain objectives."
    ],
    mentorQuestion: "Why is 99% accuracy completely misleading for predicting rare events like credit card fraud?"
  },
  {
    id: "eval_regression",
    title: "2. Regression Metrics Overview",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Regression evaluation metrics quantify the difference between the continuous numbers your model predicted and the actual true values. By examining the residual errors, you can understand whether your model consistently over-predicts, under-predicts, or makes occasional massive mistakes. In this lesson, you will learn how residuals are calculated and get an overview of standard regression metrics.",
    visualType: "model_evaluation",
    visualDescription: "Regression Error Distance Residual Diagram showing $y_i - \hat{y}_i$ errors.",
    exampleCode: `import numpy as np\n\ny_true = np.array([100, 200, 300])\ny_pred = np.array([110, 190, 320])\nresiduals = y_true - y_pred\n\nprint("Prediction Residual Errors:", residuals)`,
    tryItYourselfPrompt: "Compute prediction residuals (y_true - y_pred) for y_true=[10, 20] and y_pred=[12, 18].",
    tryItYourselfStarter: `import numpy as np\ny_true = np.array([10, 20])\ny_pred = np.array([12, 18])\nresiduals = y_true - y_pred\nprint("Residuals:", residuals)`,
    tryItYourselfAssertion: "assert list(residuals) == [-2, 2], 'Residuals should be [-2, 2]!'",
    quickCheckQuestions: [
      {
        question: "What is a prediction 'residual' in regression model evaluation?",
        options: ["The difference between actual true target value y and model predicted value y_pred ($y - \hat{y}$)", "The total dataset size", "The feature count"],
        correctIdx: 0,
        explanation: "Residual error $e_i = y_i - \hat{y}_i$ quantifies individual prediction mistakes."
      }
    ],
    keyTakeaways: [
      "Residuals measure individual prediction mistakes ($y - \hat{y}$).",
      "Regression metrics aggregate residual errors across all test samples."
    ],
    mentorQuestion: "How does inspecting a Residual Plot help diagnose non-linear patterns or heteroscedasticity?"
  },
  {
    id: "eval_mae",
    title: "3. Mean Absolute Error (MAE)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Mean Absolute Error (MAE) measures the average size of prediction errors in simple, understandable units like dollars or degrees. Because it treats all mistakes equally without squaring them, MAE gives a realistic sense of typical model error without being distorted by rare outliers. In this lesson, you will learn how to compute MAE and when to choose it for your evaluation.",
    visualType: "model_evaluation",
    visualDescription: "Absolute Error Bar Chart illustrating $n$ linear error lengths.",
    exampleCode: `from sklearn.metrics import mean_absolute_error\n\ny_true = [100, 200, 300]\ny_pred = [110, 190, 320]\n\nmae = mean_absolute_error(y_true, y_pred)\nprint("MAE: $", round(mae, 2))`,
    tryItYourselfPrompt: "Compute MAE for y_true=[10, 20], y_pred=[15, 25] using mean_absolute_error.",
    tryItYourselfStarter: `from sklearn.metrics import mean_absolute_error\nmae = mean_absolute_error([10, 20], [15, 25])\nprint("MAE:", mae)`,
    tryItYourselfAssertion: "assert mae == 5.0, 'MAE should be 5.0!'",
    quickCheckQuestions: [
      {
        question: "What is the key advantage of Mean Absolute Error (MAE)?",
        options: ["It treats all error magnitudes linearly, making it robust against extreme outliers and easily interpretable in raw data units", "It ignores errors", "It returns percentages"],
        correctIdx: 0,
        explanation: "MAE penalizes errors linearly without squaring, preserving direct real-unit interpretability."
      }
    ],
    keyTakeaways: [
      "MAE calculates average absolute missing distance.",
      "Robust against extreme outlier distortions."
    ],
    mentorQuestion: "When would a business prefer MAE over RMSE for evaluating demand forecasting models?"
  },
  {
    id: "eval_mse",
    title: "4. Mean Squared Error (MSE)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Mean Squared Error (MSE) squares every prediction error before taking the average, which means large mistakes receive a much heavier mathematical penalty. This makes MSE particularly valuable when small errors are acceptable but catastrophic misses must be avoided at all costs. In this lesson, you will learn how squaring residuals affects error penalties and why MSE is widely used in optimization.",
    visualType: "model_evaluation",
    visualDescription: "Squared Error Expansion visualizer demonstrating quadratic penalization of large errors.",
    exampleCode: `from sklearn.metrics import mean_squared_error\n\ny_true = [10, 20, 30]\ny_pred = [10, 20, 50] # Miss by 20 -> Squared error = 400!\n\nmse = mean_squared_error(y_true, y_pred)\nprint(f"MSE: {mse:.2f}")`,
    tryItYourselfPrompt: "Compute MSE for y_true=[10, 20], y_pred=[12, 22] using mean_squared_error.",
    tryItYourselfStarter: `from sklearn.metrics import mean_squared_error\nmse = mean_squared_error([10, 20], [12, 22])\nprint("MSE:", mse)`,
    tryItYourselfAssertion: "assert mse == 4.0, 'MSE should equal 4.0 (2^2)!'",
    quickCheckQuestions: [
      {
        question: "How does Mean Squared Error (MSE) treat large prediction mistakes compared to small mistakes?",
        options: ["It treats them identically", "It squares the error distance, penalizing large mistakes quadratically", "It ignores large errors"],
        correctIdx: 1,
        explanation: "Squaring residual errors ensures that a mistake of 10 units yields 100 times the penalty of a 1 unit mistake."
      }
    ],
    keyTakeaways: [
      "MSE squares errors, heavily penalizing large prediction misses.",
      "Calculated in squared units ($e.g., \$^2$)."
    ],
    mentorQuestion: "Why is MSE smooth and mathematically differentiable, making it a favorite loss function for optimization algorithms?"
  },
  {
    id: "eval_rmse",
    title: "5. Root Mean Squared Error (RMSE)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Root Mean Squared Error (RMSE) takes the square root of MSE to convert the heavily penalized error value back into the original units of your data. This gives you the best of both worlds: intuitive interpretability along with strong sensitivity to large prediction mistakes. In this lesson, you will learn how to calculate RMSE and compare it directly with MAE.",
    visualType: "model_evaluation",
    visualDescription: "Square Root Converter restoring squared unit MSE back to original data unit RMSE.",
    exampleCode: `from sklearn.metrics import mean_squared_error\nimport numpy as np\n\ny_true = [100, 200, 300]\ny_pred = [110, 190, 350]\n\nmse = mean_squared_error(y_true, y_pred)\nrmse = np.sqrt(mse)\nprint("RMSE: $", round(rmse, 2))`,
    tryItYourselfPrompt: "Compute RMSE for y_true=[10, 20], y_pred=[13, 24] using np.sqrt(mean_squared_error(...)).",
    tryItYourselfStarter: `from sklearn.metrics import mean_squared_error\nimport numpy as np\nmse = mean_squared_error([10, 20], [13, 24])\nrmse = np.sqrt(mse)\nprint("RMSE:", rmse)`,
    tryItYourselfAssertion: "assert round(rmse, 2) == 3.54, 'RMSE should be ~3.54!'",
    quickCheckQuestions: [
      {
        question: "What primary advantage does RMSE hold over MSE?",
        options: ["It restores error metrics back to original measurement units while retaining quadratic penalization for large mistakes", "It is always zero", "It runs faster"],
        correctIdx: 0,
        explanation: "Taking the square root converts squared units back into intuitive raw target data units."
      }
    ],
    keyTakeaways: [
      "RMSE = $\sqrt{MSE}$.",
      "Combines outlier sensitivity with raw-unit interpretability."
    ],
    mentorQuestion: "If $RMSE = \$50,000$ and $MAE = \$20,000$, what does the large gap between them reveal about error distributions?"
  },
  {
    id: "eval_r2",
    title: "6. R-Squared ($R^2$) Score",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "The R-Squared (R²) Score measures the proportion of variance in your target outcome that is successfully captured and explained by your input features. Ranging from 0.0 for a basic average guess up to 1.0 for a perfect fit, it tells you how much better your model is compared to a naive baseline. In this lesson, you will learn how to interpret R² scores and evaluate model fit.",
    visualType: "model_evaluation",
    visualDescription: "Variance Explanation Dial displaying 0% to 100% variance explained ($R^2$).",
    exampleCode: `from sklearn.metrics import r2_score\n\ny_true = [10, 20, 30, 40, 50]\ny_pred = [12, 18, 31, 39, 52]\n\nr2 = r2_score(y_true, y_pred)\nprint(f"R^2 Score: {r2:.4f} ({r2*100:.1f}% of target variance explained!)")`,
    tryItYourselfPrompt: "Compute R^2 score for perfect predictions y_true=[1, 2, 3], y_pred=[1, 2, 3].",
    tryItYourselfStarter: `from sklearn.metrics import r2_score\nr2 = r2_score([1, 2, 3], [1, 2, 3])\nprint("R^2 score:", r2)`,
    tryItYourselfAssertion: "assert r2 == 1.0, 'Perfect predictions should yield R^2 = 1.0!'",
    quickCheckQuestions: [
      {
        question: "What does an $R^2$ score of $0.85$ indicate about a regression model?",
        options: ["The model explains 85% of the variance in target variable y", "The model is 85% accurate in classification", "85% of predictions are wrong"],
        correctIdx: 0,
        explanation: "$R^2 = 0.85$ indicates that 85% of target variance is captured and explained by model features."
      }
    ],
    keyTakeaways: [
      "$R^2$ quantifies proportion of target variance explained.",
      "Scales relative to baseline mean model ($R^2 = 0.0$)."
    ],
    mentorQuestion: "How does Adjusted $R^2$ penalize adding useless features to a multiple regression model?"
  },
  {
    id: "eval_classification",
    title: "7. Classification Metrics Overview",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Evaluating classification models requires looking beyond simple overall accuracy, especially when dealing with rare events or imbalanced classes. By breaking down predictions into correct and incorrect categories, you can understand specific types of mistakes your model makes. In this lesson, you will learn why classification needs specialized metrics and explore the foundation of the confusion matrix.",
    visualType: "model_evaluation",
    visualDescription: "2x2 Confusion Matrix Layout mapping TP, FP, FN, TN quadrants.",
    exampleCode: `import numpy as np\n\ny_true = np.array([1, 0, 1, 1, 0])\ny_pred = np.array([1, 0, 1, 0, 0])\nprint("True Targets:", y_true)\nprint("Predicted Labels:", y_pred)`,
    tryItYourselfPrompt: "Define array y_true = [1, 0] and y_pred = [1, 1].",
    tryItYourselfStarter: `import numpy as np\ny_true = np.array([1, 0])\ny_pred = np.array([1, 1])\nprint("Arrays defined")`,
    tryItYourselfAssertion: "assert len(y_true) == 2, 'Arrays defined!'",
    quickCheckQuestions: [
      {
        question: "Why is accuracy an inadequate evaluation metric for highly imbalanced classification datasets (e.g. 99% Negative, 1% Positive)?",
        options: ["A naive model predicting 'Negative' for every sample gets 99% accuracy while catching ZERO positive cases", "Accuracy code crashes on imbalanced data", "Accuracy is non-numeric"],
        correctIdx: 0,
        explanation: "In imbalanced settings, predicting the majority class yields high accuracy while failing completely on target minority cases."
      }
    ],
    keyTakeaways: [
      "Classification requires multi-dimensional evaluation beyond raw accuracy.",
      "Differentiate True Positives (TP), False Positives (FP), False Negatives (FN), and True Negatives (TN)."
    ],
    mentorQuestion: "In medical disease screening, is a False Negative or a False Positive more dangerous?"
  },
  {
    id: "eval_accuracy",
    title: "8. Accuracy",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Beginner",
    duration: "5 min",
    shortIntro: "Accuracy is the simplest classification metric, calculating the percentage of total predictions that the model got correct. While it works well when all classes have roughly equal representation in the dataset, it can be dangerously misleading when one class is extremely rare. In this lesson, you will learn how accuracy is calculated and when it is safe or unsafe to rely on it.",
    visualType: "model_evaluation",
    visualDescription: "Accuracy Fraction Visualizer: Correct Predictions over Total Predictions.",
    exampleCode: `from sklearn.metrics import accuracy_score\n\ny_true = [1, 0, 1, 1, 0, 1, 0, 0]\ny_pred = [1, 0, 1, 0, 0, 1, 0, 1]\n\nacc = accuracy_score(y_true, y_pred)\nprint(f"Accuracy: {acc:.2f} ({acc*100:.1f}%)")`,
    tryItYourselfPrompt: "Compute accuracy for y_true=[1, 1, 0, 0], y_pred=[1, 1, 1, 0] using accuracy_score.",
    tryItYourselfStarter: `from sklearn.metrics import accuracy_score\nacc = accuracy_score([1, 1, 0, 0], [1, 1, 1, 0])\nprint("Accuracy:", acc)`,
    tryItYourselfAssertion: "assert acc == 0.75, 'Accuracy should equal 0.75 (3 out of 4 correct)!'",
    quickCheckQuestions: [
      {
        question: "When is standard accuracy a reliable evaluation metric?",
        options: ["When target classes are roughly equal and balanced in frequency", "When classes are heavily imbalanced (99:1)", "Only on regression problems"],
        correctIdx: 0,
        explanation: "Accuracy is reliable when class distribution counts are balanced."
      }
    ],
    keyTakeaways: [
      "Accuracy measures overall correct prediction ratios.",
      "Only reliable when target class distributions are balanced."
    ],
    mentorQuestion: "How can a model achieve 90% accuracy while failing every single positive prediction?"
  },
  {
    id: "eval_precision",
    title: "9. Precision",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Precision measures the exactness of your model by asking: out of all the positive predictions made, how many were actually correct in reality? High precision is critical in scenarios where false alarms carry high costs, such as email spam filters or fraud alerts. In this lesson, you will learn how to calculate Precision and understand why minimizing False Positives matters.",
    visualType: "model_evaluation",
    visualDescription: "Precision Focus Gauge measuring True Positives divided by Total Predicted Positives.",
    exampleCode: `from sklearn.metrics import precision_score\n\ny_true = [1, 0, 1, 1, 0]\ny_pred = [1, 1, 1, 0, 0] # 3 positive predictions: 2 TP, 1 FP\n\nprec = precision_score(y_true, y_pred)\nprint(f"Precision: {prec:.4f} (2 TP / 3 Predicted Positive = 66.7%)")`,
    tryItYourselfPrompt: "Compute precision for y_true=[1, 0, 1], y_pred=[1, 1, 1] using precision_score.",
    tryItYourselfStarter: `from sklearn.metrics import precision_score\nprec = precision_score([1, 0, 1], [1, 1, 1])\nprint("Precision:", prec)`,
    tryItYourselfAssertion: "assert round(prec, 2) == 0.67, 'Precision should be ~0.67 (2 TP / 3 Predicted Positives)!'",
    quickCheckQuestions: [
      {
        question: "Why is Precision the top evaluation metric for email spam filtering?",
        options: ["Because incorrectly classifying an important legitimate email as Spam (False Positive) is far worse than letting a spam email slip through into the inbox", "Precision is faster to calculate", "Precision works on text"],
        correctIdx: 0,
        explanation: "False Positives (flagging important mail as spam) destroy user trust, so spam filters optimize for High Precision."
      }
    ],
    keyTakeaways: [
      "Precision = $\frac{TP}{TP + FP}$.",
      "Focuses on minimizing False Positives (false alarms)."
    ],
    mentorQuestion: "What happens to Precision if a model predicts Positive for only 1 sample, and that sample is indeed Positive?"
  },
  {
    id: "eval_recall",
    title: "10. Recall (Sensitivity)",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "6 min",
    shortIntro: "Recall, also known as Sensitivity, measures the completeness of your model by asking: out of all actual positive cases in the dataset, how many did the model find? High recall is essential in high-stakes fields like medical screening or safety monitoring where missing a positive case can be dangerous. In this lesson, you will learn how to compute Recall and minimize False Negatives.",
    visualType: "model_evaluation",
    visualDescription: "Recall Safety Net measuring True Positives caught out of Total Actual Positives.",
    exampleCode: `from sklearn.metrics import recall_score\n\ny_true = [1, 1, 1, 0, 0] # 3 Actual Positives in reality\ny_pred = [1, 0, 1, 0, 0] # Caught 2 TP, Missed 1 FN\n\nrec = recall_score(y_true, y_pred)\nprint(f"Recall: {rec:.4f} (2 TP / 3 Actual Positives = 66.7%)")`,
    tryItYourselfPrompt: "Compute recall for y_true=[1, 1, 1], y_pred=[1, 0, 0] using recall_score.",
    tryItYourselfStarter: `from sklearn.metrics import recall_score\nrec = recall_score([1, 1, 1], [1, 0, 0])\nprint("Recall:", rec)`,
    tryItYourselfAssertion: "assert round(rec, 2) == 0.33, 'Recall should be 0.33 (1 TP / 3 Actual Positives)!'",
    quickCheckQuestions: [
      {
        question: "Why is Recall the top evaluation metric in medical cancer diagnostic screening?",
        options: ["Because failing to detect a malignant tumor (False Negative) can be fatal, so missing real positive cases must be avoided at all costs", "Recall is always 100%", "Doctors prefer recall"],
        correctIdx: 0,
        explanation: "False Negatives (missing a real disease case) have catastrophic consequences, so medical models optimize for High Recall."
      }
    ],
    keyTakeaways: [
      "Recall = $\frac{TP}{TP + FN}$.",
      "Focuses on minimizing False Negatives (missed positive cases)."
    ],
    mentorQuestion: "How can a model trivially achieve 100% Recall by predicting Positive for every single instance?"
  },
  {
    id: "eval_f1",
    title: "11. F1 Score",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "The F1 Score combines Precision and Recall into a single balanced number using their harmonic mean. Because it penalizes models that sacrifice one metric to artificially boost the other, F1 is the go-to score for evaluating imbalanced classification problems. In this lesson, you will learn how F1 Score balances false alarms against missed detections.",
    visualType: "model_evaluation",
    visualDescription: "Harmonic Mean Balance Scale balancing Precision vs Recall.",
    exampleCode: `from sklearn.metrics import f1_score\n\ny_true = [1, 0, 1, 1, 0, 1]\ny_pred = [1, 1, 1, 0, 0, 1]\n\nf1 = f1_score(y_true, y_pred)\nprint(f"F1 Score: {f1:.4f}")`,
    tryItYourselfPrompt: "Compute F1 score for y_true=[1, 1, 0], y_pred=[1, 1, 1] using f1_score.",
    tryItYourselfStarter: `from sklearn.metrics import f1_score\nf1 = f1_score([1, 1, 0], [1, 1, 1])\nprint("F1 score:", f1)`,
    tryItYourselfAssertion: "assert round(f1, 2) == 0.8, 'F1 score should equal 0.8!'",
    quickCheckQuestions: [
      {
        question: "Why does F1 Score use Harmonic Mean rather than simple Arithmetic Mean to combine Precision and Recall?",
        options: ["Harmonic mean heavily penalizes extreme imbalances (e.g. Precision=1.0, Recall=0.0 yields F1=0.0, whereas arithmetic mean yields 0.5)", "Harmonic mean is faster", "Arithmetic mean is forbidden"],
        correctIdx: 0,
        explanation: "Harmonic mean drops toward zero if either Precision or Recall approaches zero, preventing fake optimism."
      }
    ],
    keyTakeaways: [
      "F1 Score provides a single balanced metric combining Precision and Recall.",
      "Harmonic mean severely penalizes extreme metric imbalances."
    ],
    mentorQuestion: "When would you use $F_\beta$ Score (e.g., $F_2$ or $F_{0.5}$) to weigh Recall more heavily than Precision?"
  },
  {
    id: "eval_confusion_matrix",
    title: "12. Confusion Matrix",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Intermediate",
    duration: "7 min",
    shortIntro: "A Confusion Matrix is a 2x2 grid that gives you a complete visual breakdown of your model's predictions compared to actual ground truth. It neatly categorizes every outcome into True Positives, True Negatives, False Positives, and False Negatives. In this lesson, you will learn how to read a confusion matrix and extract all key classification metrics from its cells.",
    visualType: "model_evaluation",
    visualDescription: "2x2 Confusion Matrix Visualizer with cell counts.",
    exampleCode: `from sklearn.metrics import confusion_matrix\n\ny_true = [1, 0, 1, 1, 0, 0, 1, 0]\ny_pred = [1, 0, 1, 0, 0, 1, 1, 0]\n\ncm = confusion_matrix(y_true, y_pred)\nprint("Confusion Matrix:\\n", cm)\nprint(f"TN: {cm[0,0]}, FP: {cm[0,1]}\\nFN: {cm[1,0]}, TP: {cm[1,1]}")`,
    tryItYourselfPrompt: "Generate confusion_matrix for y_true=[1, 0], y_pred=[1, 0].",
    tryItYourselfStarter: `from sklearn.metrics import confusion_matrix\ncm = confusion_matrix([1, 0], [1, 0])\nprint("Matrix:\\n", cm)`,
    tryItYourselfAssertion: "assert cm[0,0] == 1 and cm[1,1] == 1, 'Check diagonal perfect counts!'",
    quickCheckQuestions: [
      {
        question: "In a binary confusion matrix matrix `cm`, what value is located at position `cm[1, 0]` (Row 1, Col 0)?",
        options: ["True Positives (TP)", "False Negatives (FN)", "False Positives (FP)", "True Negatives (TN)"],
        correctIdx: 1,
        explanation: "Row 1 represents Actual Positive; Column 0 represents Predicted Negative -> False Negative (FN)."
      }
    ],
    keyTakeaways: [
      "Confusion matrices breakdown prediction errors into actionable quadrants.",
      "Diagonal cells represent correct predictions (TN, TP); off-diagonals represent errors (FP, FN)."
    ],
    mentorQuestion: "How do you calculate Precision and Recall directly from a confusion matrix?"
  },
  {
    id: "eval_roc_auc",
    title: "13. ROC Curve & AUC Metric",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "The ROC Curve plots a model's true positive rate against its false positive rate across every possible classification decision threshold. The Area Under the Curve (AUC) summarizes this curve into a single score between 0.5 for random guessing and 1.0 for perfect ranking. In this lesson, you will learn how ROC curves work and how AUC evaluates model discrimination.",
    visualType: "model_evaluation",
    visualDescription: "ROC Curve Chart plotting TPR vs FPR across thresholds with shaded AUC area.",
    exampleCode: `from sklearn.metrics import roc_auc_score\nimport numpy as np\n\ny_true = np.array([0, 0, 1, 1])\ny_scores = np.array([0.1, 0.4, 0.35, 0.8]) # Predicted probability scores\n\nauc = roc_auc_score(y_true, y_scores)\nprint(f"ROC AUC Score: {auc:.4f}")`,
    tryItYourselfPrompt: "Compute roc_auc_score for y_true=[0, 1], y_scores=[0.2, 0.9].",
    tryItYourselfStarter: `from sklearn.metrics import roc_auc_score\nauc = roc_auc_score([0, 1], [0.2, 0.9])\nprint("ROC AUC:", auc)`,
    tryItYourselfAssertion: "assert auc == 1.0, 'Perfect score ordering yields AUC = 1.0!'",
    quickCheckQuestions: [
      {
        question: "What does an ROC AUC score of $0.50$ indicate about a binary classification model?",
        options: ["The model predictions are no better than random guessing (flipping a coin)", "Perfect classification", "Zero errors"],
        correctIdx: 0,
        explanation: "AUC = 0.50 corresponds to the diagonal chance line, indicating random guessing performance."
      }
    ],
    keyTakeaways: [
      "ROC Curves evaluate model performance across ALL decision thresholds.",
      "AUC quantifies overall probability ranking quality ($0.5$ random to $1.0$ perfect)."
    ],
    mentorQuestion: "Why is ROC AUC invariant to classification decision threshold selection?"
  },
  {
    id: "eval_comparing",
    title: "14. Model Comparison & Selection",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Advanced",
    duration: "8 min",
    shortIntro: "Selecting the best model for a real-world project involves comparing multiple candidate algorithms across both performance scores and practical constraints. In addition to accuracy or F1 score, data scientists must evaluate factors like prediction speed, memory usage, and business explainability. In this lesson, you will learn how to create a structured comparison table to choose the right model.",
    visualType: "model_evaluation",
    visualDescription: "Multi-Metric Model Evaluation Radar Comparison Chart.",
    exampleCode: `import pandas as pd\n\nresults = pd.DataFrame({\n    "Model": ["Logistic Reg", "Random Forest", "XGBoost"],\n    "Accuracy": [0.82, 0.89, 0.91],\n    "Latency_ms": [2, 18, 25]\n})\nprint(results)`,
    tryItYourselfPrompt: "Print model comparison summary.",
    tryItYourselfStarter: `import pandas as pd\ndf = pd.DataFrame({"Model": ["A", "B"], "Accuracy": [0.8, 0.9]})\nprint(df)`,
    tryItYourselfAssertion: "assert len(df) == 2, 'Summary printed!'",
    quickCheckQuestions: [
      {
        question: "What non-predictive trade-off factors must be evaluated when choosing a final model for deployment?",
        options: ["Inference latency, memory footprint, explainability, and maintenance effort", "Keyboard brand", "Screen size"],
        correctIdx: 0,
        explanation: "Real-world engineering deployment requires balancing accuracy against latency, memory, and interpretability."
      }
    ],
    keyTakeaways: [
      "Model selection is a multi-dimensional engineering trade-off.",
      "High accuracy must be weighed against production latency and compute cost."
    ],
    mentorQuestion: "Why might a high-frequency trading firm prefer a linear model with 1ms latency over a complex deep model with 200ms latency?"
  },
  {
    id: "eval_data_leakage",
    title: "15. Data Leakage & Evaluation Pitfalls",
    group: "Data Science",
    category: "Data Science",
    topicName: "Model Evaluation",
    level: "Advanced",
    duration: "9 min",
    shortIntro: "Data Leakage occurs when information from the test dataset or future events accidentally slips into the training phase, giving an unrealistically high performance score. When deployed in the real world, such models fail completely because the leaked information is no longer available. In this lesson, you will learn how to identify common data leakage traps and prevent them using scikit-learn pipelines.",
    visualType: "model_evaluation",
    visualDescription: "Data Leakage Inspection Flowchart highlighting future temporal contamination.",
    exampleCode: `# Classic Data Leakage Mistake:\n# Fitting StandardScaler on the ENTIRE dataset before splitting into train/test!\n# FIX: Split into train/test FIRST; Fit scaler on train ONLY.\nprint("Always fit scalers and imputers on Training data ONLY to prevent Data Leakage!")`,
    tryItYourselfPrompt: "Print the phrase describing proper scaler fitting to prevent data leakage.",
    tryItYourselfStarter: `rule = "Fit scaler on Training data ONLY"\nprint(rule)`,
    tryItYourselfAssertion: "assert rule != '', 'Rule printed!'",
    quickCheckQuestions: [
      {
        question: "How can data scientists prevent feature scaling Data Leakage during cross-validation?",
        options: ["Use scikit-learn `Pipeline` objects to ensure scalers fit inside each training fold independently", "Scale raw files on disk", "Skip scaling"],
        correctIdx: 0,
        explanation: "Scikit-learn `Pipeline` encapsulates preprocessing so scalers fit strictly on training folds during CV."
      }
    ],
    keyTakeaways: [
      "Data Leakage creates unrealistically optimistic evaluation metrics that crash in production.",
      "Use `Pipeline` objects to isolate preprocessing inside cross-validation loops."
    ],
    mentorQuestion: "How does temporal data leakage occur when shuffling time-series data randomly instead of using TimeSeriesSplit?"
  }
];
