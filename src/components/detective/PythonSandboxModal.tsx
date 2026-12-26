import React, { useState } from "react";
import { DetectiveInvestigationCase } from "../../types/detective";
import { 
  X, 
  Play, 
  Terminal, 
  RotateCcw, 
  Sparkles, 
  Copy, 
  Check, 
  Code2,
  Database
} from "lucide-react";
import Editor from "@monaco-editor/react";
import { initPyodide, decodePythonOutput } from "../../pyodideHelper";

interface PythonSandboxModalProps {
  caseData: DetectiveInvestigationCase;
  onClose: () => void;
}

export default function PythonSandboxModal({
  caseData,
  onClose
}: PythonSandboxModalProps) {
  const [code, setCode] = useState<string>(caseData.starterCode);
  const [output, setOutput] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Initializing Python Pyodide runtime & loading dataset 'df'...");

    const stdoutLogs: string[] = [];
    const stderrLogs: string[] = [];

    try {
      const pyodide = await initPyodide();

      pyodide.setStdout({
        batched: (msg: any) => {
          const decoded = decodePythonOutput(msg);
          if (decoded) stdoutLogs.push(decoded);
        }
      });

      pyodide.setStderr({
        batched: (msg: any) => {
          const decoded = decodePythonOutput(msg);
          if (decoded) stderrLogs.push(decoded);
        }
      });

      // Inject CSV Data as df
      const escapedCsv = caseData.csvData.replace(/\\/g, "\\\\").replace(/`/g, "\\`");
      const prepCode = `
import pandas as pd
import io

csv_str = """${escapedCsv}"""
df = pd.read_csv(io.StringIO(csv_str))
`;
      await pyodide.runPythonAsync(prepCode);
      const result = await pyodide.runPythonAsync(code);

      let finalOutput = "";
      if (stdoutLogs.length > 0) finalOutput += stdoutLogs.join("\n") + "\n";
      if (stderrLogs.length > 0) finalOutput += "Stderr:\n" + stderrLogs.join("\n") + "\n";
      if (result !== undefined && result !== null && String(result) !== "None") {
        finalOutput += String(result);
      }

      setOutput(finalOutput.trim() || "(Execution completed with no output)");
    } catch (err: any) {
      setOutput(`Error executing Python code:\n${err.message || String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        console.warn("Fallback copy failed:", e);
      }
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#111C2E] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 shrink-0">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                Python Analytics Sandbox
              </h3>
              <p className="text-xs text-slate-500 font-mono truncate">
                Dataset <span className="text-blue-500 font-bold">df</span> ({caseData.datasetName})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setCode(caseData.starterCode)}
              className="p-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Reset Code"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              onClick={handleCopyCode}
              className="p-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Copy Code"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body: Monaco Editor + Terminal Output */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 dark:bg-slate-800 min-h-[320px] max-h-[55vh] overflow-y-auto">
          
          {/* Editor Column */}
          <div className="bg-white dark:bg-[#0B1220] flex flex-col min-h-[200px]">
            <div className="p-2.5 px-4 bg-slate-50 dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 font-bold">script.py</span>
              <span className="text-[10px] text-blue-500">Python 3 (Pyodide)</span>
            </div>
            
            <div className="flex-1 min-h-[180px]">
              <Editor
                height="100%"
                defaultLanguage="python"
                value={code}
                onChange={(val) => setCode(val || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 12,
                  fontFamily: "monospace",
                  scrollBeyondLastLine: false,
                  wordWrap: "on"
                }}
              />
            </div>
          </div>

          {/* Terminal Output Column */}
          <div className="bg-slate-900 text-slate-100 flex flex-col min-h-[160px]">
            <div className="p-2.5 px-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Terminal stdout</span>
              {isRunning && <span className="text-blue-400 animate-pulse font-bold">Running...</span>}
            </div>

            <pre className="flex-1 p-4 text-xs font-mono text-slate-200 overflow-y-auto whitespace-pre-wrap selection:bg-blue-600 selection:text-white max-h-[250px]">
              {output || "# Output will appear here when you click 'Run Python Script'"}
            </pre>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0E1726] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-[11px] text-slate-500">
            💡 Query <span className="font-mono text-blue-500 font-bold">df</span> to cross-check columns, calculate group totals, or find nulls.
          </p>

          <div className="flex items-center gap-2 justify-end">
            <button
              onClick={onClose}
              className="py-2 px-4 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="py-2 px-5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-blue-500/20 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{isRunning ? "Executing..." : "Run Python Script"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
