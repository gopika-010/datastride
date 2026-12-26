import React from "react";
import { WifiOff, Sparkles, AlertTriangle, FileX, Database, RefreshCw, ChevronRight } from "lucide-react";

interface NetworkErrorCardProps {
  onRetry?: () => void;
  className?: string;
}

export const NetworkErrorCard: React.FC<NetworkErrorCardProps> = ({ onRetry, className = "" }) => {
  return (
    <div className={`p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100 space-y-3 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-rose-100 dark:bg-rose-900/60 rounded-xl text-rose-600 dark:text-rose-400">
          <WifiOff className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-rose-950 dark:text-rose-100">Connection lost</h4>
          <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
            Check your internet connection and try again.
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
};

interface AIErrorCardProps {
  onRetry?: () => void;
  className?: string;
}

export const AIErrorCard: React.FC<AIErrorCardProps> = ({ onRetry, className = "" }) => {
  return (
    <div className={`p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 space-y-3 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-amber-100 dark:bg-amber-900/60 rounded-xl text-amber-600 dark:text-amber-400">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-amber-950 dark:text-amber-100">AI Mentor is temporarily unavailable.</h4>
          <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
            Your work is safe. Try again in a moment.
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

interface PythonExecutionErrorDisplayProps {
  errorMessage: string;
  relevantLine?: string | number | null;
  aiExplanation?: string | null;
  suggestedStep?: string | null;
  className?: string;
}

export const PythonExecutionErrorDisplay: React.FC<PythonExecutionErrorDisplayProps> = ({
  errorMessage,
  relevantLine,
  aiExplanation,
  suggestedStep,
  className = ""
}) => {
  return (
    <div className={`p-5 rounded-2xl bg-slate-900 border border-rose-900/60 text-slate-100 space-y-4 font-sans ${className}`}>
      <div className="flex items-center gap-2 text-rose-400">
        <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0" />
        <h4 className="font-bold text-sm text-white">Your code couldn't run.</h4>
      </div>

      {/* Error Message */}
      <div className="p-3 bg-rose-950/60 border border-rose-800/80 rounded-xl font-mono text-xs text-rose-200 break-words leading-relaxed">
        <span className="font-bold text-rose-400 block mb-1">Error message:</span>
        {errorMessage}
      </div>

      {/* Relevant Line */}
      {relevantLine && (
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-amber-300">
          <span className="font-bold text-slate-400 block mb-1">Relevant line:</span>
          {typeof relevantLine === "number" ? `Line ${relevantLine}` : relevantLine}
        </div>
      )}

      {/* AI Explanation */}
      {aiExplanation && (
        <div className="p-3 bg-teal-950/40 border border-teal-800/60 rounded-xl text-xs text-teal-200 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-teal-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI explanation:</span>
          </div>
          <p className="leading-relaxed">{aiExplanation}</p>
        </div>
      )}

      {/* Suggested Next Step */}
      {suggestedStep && (
        <div className="p-3 bg-blue-950/40 border border-blue-800/60 rounded-xl text-xs text-blue-200 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-blue-400">
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Suggested next step:</span>
          </div>
          <p className="leading-relaxed">{suggestedStep}</p>
        </div>
      )}
    </div>
  );
};

interface DatasetUploadErrorCardProps {
  onChooseAnother?: () => void;
  className?: string;
}

export const DatasetUploadErrorCard: React.FC<DatasetUploadErrorCardProps> = ({ onChooseAnother, className = "" }) => {
  return (
    <div className={`p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100 space-y-3 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-rose-100 dark:bg-rose-900/60 rounded-xl text-rose-600 dark:text-rose-400">
          <FileX className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-rose-950 dark:text-rose-100">We couldn't read this dataset.</h4>
          <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
            Check that your file is a valid CSV or supported format.
          </p>
        </div>
      </div>
      {onChooseAnother && (
        <button
          onClick={onChooseAnother}
          className="mt-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <span>Choose Another File</span>
        </button>
      )}
    </div>
  );
};

interface DatabaseErrorCardProps {
  onRetrySave?: () => void;
  className?: string;
}

export const DatabaseErrorCard: React.FC<DatabaseErrorCardProps> = ({ onRetrySave, className = "" }) => {
  return (
    <div className={`p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 space-y-3 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-amber-100 dark:bg-amber-900/60 rounded-xl text-amber-600 dark:text-amber-400">
          <Database className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-amber-950 dark:text-amber-100">We couldn't save your progress.</h4>
          <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
            Your current session is still open. Try saving again.
          </p>
        </div>
      </div>
      {onRetrySave && (
        <button
          onClick={onRetrySave}
          className="mt-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Retry Save</span>
        </button>
      )}
    </div>
  );
};
