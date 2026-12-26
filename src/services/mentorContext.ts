// Centralized Real-time Context Provider for Data Stride Gemini AI Mentor

export interface MentorContextData {
  currentSection: "learn" | "code" | "analyze" | "detective" | "portfolio" | "dashboard";
  currentTopic?: string;
  currentSubtopic?: string;
  currentDataset?: string;
  datasetColumns?: string[];
  datasetStats?: Record<string, any>;
  currentCode?: string;
  currentError?: string;
  currentOutput?: string;
  currentCase?: string;
  businessProblem?: string;
  investigationStage?: string;
  selectedAngle?: string;
  revealedEvidence?: string[];
  learnerObservation?: string;
  learnerHypothesis?: string;
  hintLevel?: 1 | 2 | 3;
}

type ContextListener = (context: MentorContextData) => void;

function hasContextChanged(current: MentorContextData, partial: Partial<MentorContextData>): boolean {
  for (const key of Object.keys(partial) as (keyof MentorContextData)[]) {
    const currentVal = current[key];
    const nextVal = partial[key];
    if (Array.isArray(currentVal) && Array.isArray(nextVal)) {
      if (currentVal.length !== nextVal.length || currentVal.some((item, i) => item !== nextVal[i])) {
        return true;
      }
    } else if (currentVal !== nextVal) {
      return true;
    }
  }
  return false;
}

class MentorContextManager {
  private context: MentorContextData = {
    currentSection: "dashboard"
  };
  private listeners: Set<ContextListener> = new Set();

  public getContext(): MentorContextData {
    return { ...this.context };
  }

  public setContext(partial: Partial<MentorContextData>) {
    if (!hasContextChanged(this.context, partial)) {
      return;
    }

    this.context = {
      ...this.context,
      ...partial
    };

    // Notify all listeners
    const snapshot = this.getContext();
    this.listeners.forEach((listener) => {
      try {
        listener(snapshot);
      } catch (err) {
        console.error("Error in mentor context listener:", err);
      }
    });
  }

  public updateContext(partial: Partial<MentorContextData>) {
    this.setContext(partial);
  }

  public subscribe(listener: ContextListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const mentorContextManager = new MentorContextManager();

