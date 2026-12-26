import React, { useState, useEffect, useRef } from "react";
import { User } from "../types";
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Play, 
  Sparkles, 
  Code2, 
  Cpu, 
  Layers, 
  Database, 
  BarChart4, 
  PieChart, 
  TrendingUp, 
  Zap, 
  Check, 
  ArrowRight, 
  HelpCircle, 
  RefreshCw, 
  BrainCircuit, 
  MessageSquare, 
  Clock, 
  ChevronLeft, 
  Terminal, 
  Flame, 
  FolderCheck, 
  Target, 
  ShieldCheck, 
  Award, 
  Activity, 
  Eye, 
  FlaskConical,
  RotateCcw,
  Binary,
  Variable,
  Hash,
  FileCode2,
  Table,
  Filter,
  BarChart,
  LineChart,
  GitMerge,
  CheckCircle,
  XCircle,
  Lightbulb,
  Copy
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Editor from "@monaco-editor/react";
import { initPyodide, decodePythonOutput } from "../pyodideHelper";
import { Lesson, QuizQuestion, VisualType, getAcademyLessons } from "../lessonsData";
import LearningJourney3D from "./LearningJourney3D";

interface LearningHubProps {
  user: User;
  onUserUpdate: (updatedUser: User) => void;
  onNavigate: (tab: any, datasetId?: string, starterCode?: string) => void;
  initialCategory?: string;
}

// ==========================================
// VISUAL DIAGRAM RENDERER COMPONENTS
// ==========================================

function VariablesVisualizer() {
  const [val, setVal] = useState<string>("Alice");
  const [count, setCount] = useState<number>(5);

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Variable className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          <h4 className="font-bold text-sm text-cyan-900 dark:text-cyan-300">Memory Address & Reference Diagram</h4>
        </div>
        <span className="text-[10px] font-mono bg-blue-50 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-400/30 font-bold">
          RAM Stack & Heap
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Variable Pointers */}
        <div className="space-y-3 bg-slate-50 dark:bg-[#1E293B]/80 p-4 rounded-xl border border-slate-200 dark:border-white/5">
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Stack Variable References:</p>
          
          <div className="flex items-center justify-between p-2.5 bg-white dark:bg-[#0F172A] rounded-lg border border-cyan-200 dark:border-cyan-500/30">
            <span className="font-mono text-xs text-cyan-800 dark:text-cyan-300 font-bold">user_name</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">points to &rarr; 0x7FF1</span>
          </div>

          <div className="flex items-center justify-between p-2.5 bg-white dark:bg-[#0F172A] rounded-lg border border-purple-200 dark:border-purple-500/30">
            <span className="font-mono text-xs text-purple-800 dark:text-purple-300 font-bold">item_count</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">points to &rarr; 0x7FF2</span>
          </div>

          {/* Interactive controls */}
          <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2">
            <p className="text-[11px] text-slate-600 dark:text-slate-400">Modify values to see memory updates:</p>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={val} 
                onChange={(e) => setVal(e.target.value)}
                className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white px-2.5 py-1 rounded w-full font-mono focus:border-cyan-500 focus:outline-none"
                placeholder="Name"
              />
              <input 
                type="number" 
                value={count} 
                onChange={(e) => setCount(Number(e.target.value))}
                className="bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-white/20 text-xs text-slate-900 dark:text-white px-2.5 py-1 rounded w-20 font-mono focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Memory Heap Blocks */}
        <div className="space-y-3 bg-slate-50 dark:bg-[#1E293B]/80 p-4 rounded-xl border border-slate-200 dark:border-white/5">
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Heap Object Storage:</p>
          
          <div className="p-3 bg-white dark:bg-[#0F172A] rounded-lg border border-cyan-300 dark:border-cyan-500/40 relative overflow-hidden">
            <div className="flex justify-between text-[10px] text-cyan-800 dark:text-cyan-400 font-mono mb-1 font-bold">
              <span>Address: 0x7FF1</span>
              <span>Type: str</span>
            </div>
            <div className="text-sm font-mono font-bold text-cyan-900 dark:text-cyan-200 truncate">
              "{val}"
            </div>
          </div>

          <div className="p-3 bg-white dark:bg-[#0F172A] rounded-lg border border-purple-300 dark:border-purple-500/40 relative overflow-hidden">
            <div className="flex justify-between text-[10px] text-purple-800 dark:text-purple-400 font-mono mb-1 font-bold">
              <span>Address: 0x7FF2</span>
              <span>Type: int</span>
            </div>
            <div className="text-sm font-mono font-bold text-purple-900 dark:text-purple-200">
              {count}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataTypesVisualizer() {
  const [selectedType, setSelectedType] = useState<"int" | "float" | "str" | "bool">("int");

  const typeDetails = {
    int: { value: "42", bytes: "8 Bytes", description: "Whole integers without decimals. Fast & exact arithmetic." },
    float: { value: "3.14159", bytes: "8 Bytes", description: "IEEE-754 double precision floating point numbers." },
    str: { value: '"DataStride"', bytes: "50+ Bytes", description: "Immutable sequence of Unicode text characters." },
    bool: { value: "True", bytes: "1 Byte", description: "Logical truth value representing True (1) or False (0)." }
  };

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-purple-200 dark:border-purple-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Binary className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <h4 className="font-bold text-sm text-purple-900 dark:text-purple-300">Primitive Data Type Inspector</h4>
        </div>
        <span className="text-[10px] font-mono bg-purple-50 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-400/30 font-bold">
          Type System
        </span>
      </div>

      <div className="flex gap-2">
        {(["int", "float", "str", "bool"] as const).map(t => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedType === t 
                ? "bg-purple-600 text-white shadow-md border border-purple-400" 
                : "bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-4 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-white/10 space-y-2 font-mono">
        <div className="flex justify-between items-center text-xs border-b border-slate-200 dark:border-white/10 pb-2">
          <span className="text-purple-700 dark:text-purple-400 font-bold">class '{selectedType}'</span>
          <span className="text-slate-500 dark:text-slate-400 text-[10px]">Memory Footprint: {typeDetails[selectedType].bytes}</span>
        </div>
        <div className="text-base text-cyan-800 dark:text-cyan-300 font-bold">
          Example Value: <span className="text-emerald-700 dark:text-emerald-400">{typeDetails[selectedType].value}</span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-1">
          {typeDetails[selectedType].description}
        </p>
      </div>
    </div>
  );
}

function LoopsVisualizer() {
  const [step, setStep] = useState<number>(1);
  const maxSteps = 5;

  const totalSum = (step * (step + 1)) / 2;

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-cyan-200 dark:border-cyan-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <RotateCcw className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          <h4 className="font-bold text-sm text-cyan-900 dark:text-cyan-300">Loop Iteration Stepper</h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep(prev => (prev > 1 ? prev - 1 : 1))}
            className="px-2.5 py-1 bg-slate-100 dark:bg-[#1E293B] hover:bg-slate-200 dark:hover:bg-white/10 text-xs text-slate-700 dark:text-slate-300 rounded font-bold cursor-pointer"
          >
            &larr; Prev
          </button>
          <button
            onClick={() => setStep(prev => (prev < maxSteps ? prev + 1 : 1))}
            className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-xs text-white rounded font-bold shadow-xs cursor-pointer"
          >
            Next Step ({step}/{maxSteps}) &rarr;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 bg-slate-900 dark:bg-[#0F172A] rounded-xl font-mono text-xs border border-slate-800 dark:border-white/10 space-y-1 text-slate-100">
          <p className="text-slate-400">// Executing for loop:</p>
          <p className={step === 1 ? "text-cyan-300 font-bold bg-cyan-950/80 p-1 rounded" : "text-slate-300"}>total = 0</p>
          <p className="text-cyan-300 font-bold">for i in range(1, 6):</p>
          <p className="text-emerald-400 pl-4 bg-emerald-950/60 p-1 rounded">
            total += i  <span className="text-slate-400">// Adding i = {step}</span>
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 dark:bg-[#1E293B] rounded-xl text-xs space-y-3 border border-slate-200 dark:border-white/5">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-400">Loop Counter (i):</span>
            <span className="font-mono text-base font-bold text-cyan-700 dark:text-cyan-400">{step}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-400">Accumulated Total:</span>
            <span className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">{totalSum}</span>
          </div>
          <div className="flex gap-1.5 pt-2">
            {[1, 2, 3, 4, 5].map(num => (
              <div 
                key={num}
                className={`flex-1 text-center py-2 rounded font-mono text-xs font-bold transition-all ${
                  num <= step 
                    ? "bg-cyan-600 text-white border border-cyan-400" 
                    : "bg-slate-200 dark:bg-[#0F172A] text-slate-600 dark:text-slate-600 border border-slate-300 dark:border-white/5"
                }`}
              >
                i={num}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ListsVisualizer() {
  const [sliceStart, setSliceStart] = useState<number>(0);
  const [sliceEnd, setSliceEnd] = useState<number>(3);
  const fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Table className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">List Indexing & Slicing Pointer</h4>
        </div>
        <span className="text-[10px] font-mono bg-emerald-50 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-400/30 font-bold">
          fruits[{sliceStart}:{sliceEnd}]
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2 pt-2">
        {fruits.map((item, idx) => {
          const isSliced = idx >= sliceStart && idx < sliceEnd;
          return (
            <div 
              key={idx}
              className={`p-3 rounded-xl border text-center transition-all ${
                isSliced 
                  ? "bg-emerald-100 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-white shadow-md font-bold scale-105" 
                  : "bg-slate-50 dark:bg-[#1E293B] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400"
              }`}
            >
              <div className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 mb-1">Index [{idx}]</div>
              <div className="font-bold text-xs font-mono">{item}</div>
              <div className="text-[9px] font-mono text-purple-700 dark:text-purple-400 mt-1">Neg: [{idx - fruits.length}]</div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-slate-50 dark:bg-[#0F172A] p-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-600 dark:text-slate-400">Start Index:</span>
          <input 
            type="range" min="0" max="4" value={sliceStart}
            onChange={(e) => setSliceStart(Math.min(Number(e.target.value), sliceEnd - 1))}
            className="accent-emerald-600 dark:accent-emerald-400 cursor-pointer"
          />
          <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">{sliceStart}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-600 dark:text-slate-400">Stop Index:</span>
          <input 
            type="range" min="1" max="5" value={sliceEnd}
            onChange={(e) => setSliceEnd(Math.max(Number(e.target.value), sliceStart + 1))}
            className="accent-emerald-600 dark:accent-emerald-400 cursor-pointer"
          />
          <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">{sliceEnd}</span>
        </div>
        <div className="ml-auto font-mono text-cyan-800 dark:text-cyan-300 font-bold">
          Sliced Output: [{fruits.slice(sliceStart, sliceEnd).map(f => `"${f}"`).join(", ")}]
        </div>
      </div>
    </div>
  );
}

function NumPyVisualizer() {
  const [multiplier, setMultiplier] = useState<number>(2);

  const matrix = [
    [10, 20, 30],
    [40, 50, 60]
  ];

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-cyan-200 dark:border-cyan-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          <h4 className="font-bold text-sm text-cyan-900 dark:text-cyan-300">NumPy 2D Matrix & Vector Broadcasting</h4>
        </div>
        <span className="text-[10px] font-mono bg-cyan-50 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-200 dark:border-cyan-400/30 font-bold">
          Shape: (2, 3)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-400">Original Matrix <span className="font-mono text-cyan-700 dark:text-cyan-400">arr</span>:</p>
          <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-[#0F172A] p-3 rounded-xl border border-slate-200 dark:border-white/10">
            {matrix.flat().map((val, idx) => (
              <div key={idx} className="p-2.5 bg-white dark:bg-[#1E293B] rounded text-center font-mono text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/5">
                {val}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Vectorized Computation (<span className="font-mono text-emerald-700 dark:text-emerald-400">arr * {multiplier}</span>):
          </p>
          <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-[#0F172A] p-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30">
            {matrix.flat().map((val, idx) => (
              <div key={idx} className="p-2.5 bg-emerald-50 dark:bg-emerald-950/60 rounded text-center font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40">
                {val * multiplier}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between bg-slate-50 dark:bg-[#1E293B] p-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs">
        <span className="text-slate-700 dark:text-slate-300 font-medium">Adjust Scalar Multiplier:</span>
        <div className="flex items-center gap-2">
          {[2, 5, 10].map(m => (
            <button 
              key={m} 
              onClick={() => setMultiplier(m)}
              className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                multiplier === m ? "bg-cyan-600 text-white" : "bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent"
              }`}
            >
              * {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PandasVisualizer() {
  const [filterActive, setFilterActive] = useState<boolean>(false);

  const dfData = [
    { name: "Alice", age: 25, salary: 70000, dept: "Engineering" },
    { name: "Bob", age: 30, salary: 85000, dept: "Data Science" },
    { name: "Charlie", age: 35, salary: 95000, dept: "Data Science" },
    { name: "Diana", age: 28, salary: 78000, dept: "Design" }
  ];

  const displayed = filterActive ? dfData.filter(d => d.salary > 80000) : dfData;

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h4 className="font-bold text-sm text-blue-900 dark:text-blue-300">Pandas Tabular DataFrame Inspector</h4>
        </div>
        <button
          onClick={() => setFilterActive(!filterActive)}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            filterActive ? "bg-blue-600 text-white shadow-md" : "bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
        >
          <Filter className="h-3.5 w-3.5" />
          <span>df['Salary'] &gt; 80,000</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0F172A]">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-white/10">
            <tr>
              <th className="p-2.5 text-blue-700 dark:text-blue-400">Index</th>
              <th className="p-2.5">Name (str)</th>
              <th className="p-2.5">Age (int)</th>
              <th className="p-2.5 text-emerald-700 dark:text-emerald-400">Salary (int)</th>
              <th className="p-2.5">Dept (str)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/5 text-slate-800 dark:text-slate-200">
            {displayed.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                <td className="p-2.5 text-blue-700 dark:text-blue-400 font-bold">{idx}</td>
                <td className="p-2.5 font-bold">{row.name}</td>
                <td className="p-2.5">{row.age}</td>
                <td className="p-2.5 text-emerald-700 dark:text-emerald-300 font-bold">${row.salary.toLocaleString()}</td>
                <td className="p-2.5 text-slate-500 dark:text-slate-400">{row.dept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SQLVisualizer() {
  const [joinType, setJoinType] = useState<"INNER" | "LEFT" | "RIGHT" | "FULL">("INNER");

  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-amber-200 dark:border-amber-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <GitMerge className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h4 className="font-bold text-sm text-amber-900 dark:text-amber-300">Interactive SQL Table JOIN Venn Diagram</h4>
        </div>
        <div className="flex gap-1">
          {(["INNER", "LEFT", "RIGHT", "FULL"] as const).map(type => (
            <button
              key={type}
              onClick={() => setJoinType(type)}
              className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                joinType === type ? "bg-amber-500 text-slate-950 shadow-md" : "bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-400"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Venn circles graphic */}
        <div className="relative h-40 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center overflow-hidden">
          <div className={`w-28 h-28 rounded-full border-2 border-blue-500/80 flex items-center justify-center text-xs font-bold font-mono transition-all ${
            joinType === "LEFT" || joinType === "INNER" || joinType === "FULL" ? "bg-blue-200 dark:bg-blue-500/30 text-blue-900 dark:text-white" : "text-slate-400"
          }`}>
            Table A
          </div>
          <div className={`w-28 h-28 rounded-full border-2 border-amber-500/80 -ml-10 flex items-center justify-center text-xs font-bold font-mono transition-all ${
            joinType === "RIGHT" || joinType === "INNER" || joinType === "FULL" ? "bg-amber-200 dark:bg-amber-500/30 text-amber-900 dark:text-white" : "text-slate-400"
          }`}>
            Table B
          </div>
        </div>

        <div className="space-y-2 text-xs font-mono bg-slate-50 dark:bg-[#1E293B] p-3.5 rounded-xl border border-slate-200 dark:border-white/5">
          <p className="text-amber-800 dark:text-amber-300 font-bold">SQL Query Result:</p>
          <p className="text-slate-700 dark:text-slate-300">
            SELECT * FROM users <br />
            <span className="text-amber-700 dark:text-amber-400 font-bold">{joinType} JOIN</span> orders ON users.id = orders.user_id;
          </p>
          <div className="text-[11px] text-slate-400 pt-2 border-t border-white/10">
            {joinType === "INNER" && "Returns only records where user_id matches in both tables."}
            {joinType === "LEFT" && "Returns all records from users, plus matching orders."}
            {joinType === "RIGHT" && "Returns all orders, plus matching users."}
            {joinType === "FULL" && "Returns all records when there is a match in either table."}
          </div>
        </div>
      </div>
    </div>
  );
}

function MLVisualizer() {
  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-purple-200 dark:border-purple-500/30 text-slate-900 dark:text-white space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <h4 className="font-bold text-sm text-purple-900 dark:text-purple-300">Machine Learning Supervised Pipeline</h4>
        </div>
        <span className="text-[10px] font-mono bg-purple-50 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-400/30 font-bold">
          Model Workflow
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <div className="p-3 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">1. Raw Data</span>
          <div className="font-bold text-xs text-cyan-800 dark:text-cyan-300">Features X & Target y</div>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">2. Split</span>
          <div className="font-bold text-xs text-purple-800 dark:text-purple-300">80% Train / 20% Test</div>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-white/10 text-center space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">3. Training</span>
          <div className="font-bold text-xs text-amber-800 dark:text-amber-300">model.fit(X_train, y_train)</div>
        </div>
        <div className="p-3 bg-emerald-50 dark:bg-[#0F172A] rounded-xl border border-emerald-300 dark:border-emerald-500/30 text-center space-y-1">
          <span className="text-[10px] text-emerald-800 dark:text-emerald-400 font-mono font-bold">4. Evaluation</span>
          <div className="font-bold text-xs text-emerald-900 dark:text-emerald-300">model.predict(X_test)</div>
        </div>
      </div>
    </div>
  );
}

// Fallback generic visual component
function GenericVisualizer({ title }: { title: string }) {
  return (
    <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 text-slate-900 dark:text-white space-y-3 shadow-xs">
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
        <FlaskConical className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
        <h4 className="font-bold text-sm text-cyan-900 dark:text-cyan-300">{title} Concept Diagram</h4>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        Interactive visual model for <strong>{title}</strong>. Experiment with the parameters below or run the code sandbox to observe outputs in real time.
      </p>
    </div>
  );
}

function RenderVisualExplanation({ visualType, title }: { visualType: VisualType; title: string }) {
  switch (visualType) {
    case "variables": return <VariablesVisualizer />;
    case "datatypes": return <DataTypesVisualizer />;
    case "loops": return <LoopsVisualizer />;
    case "lists": return <ListsVisualizer />;
    case "numpy": return <NumPyVisualizer />;
    case "pandas": return <PandasVisualizer />;
    case "sql": return <SQLVisualizer />;
    case "machine_learning": return <MLVisualizer />;
    default: return <GenericVisualizer title={title} />;
  }
}

// ==========================================
// MAIN LEARNING HUB COMPONENT
// ==========================================

export default function LearningHub({ user, onUserUpdate, onNavigate, initialCategory }: LearningHubProps) {
  const academyLessons = getAcademyLessons();

  const [selectedGroup, setSelectedGroup] = useState<"Python" | "Data Science">("Python");
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Lesson Execution & Interactive States
  const [sandboxCode, setSandboxCode] = useState<string>("");
  const [tryCode, setTryCode] = useState<string>("");
  const [executionOutput, setExecutionOutput] = useState<string[]>([]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [tryResult, setTryResult] = useState<{ success: boolean; message: string } | null>(null);

  // Quick Check States
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  // AI Mentor States
  const [mentorInput, setMentorInput] = useState<string>("");
  const [mentorResponse, setMentorResponse] = useState<string | null>(null);
  const [mentorSuggestions, setMentorSuggestions] = useState<string[]>([
    "Explain simply with an analogy",
    "Give me a hint on this concept",
    "How is this used in real data?"
  ]);
  const [isMentorThinking, setIsMentorThinking] = useState<boolean>(false);
  const [copiedSandbox, setCopiedSandbox] = useState<boolean>(false);
  const [copiedTry, setCopiedTry] = useState<boolean>(false);

  // View Mode: 3D Learning Journey vs Topics List
  const [learnViewMode, setLearnViewMode] = useState<"journey" | "topics">("journey");

  // User Progress local cache
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => user?.completedLessons || []);
  const completedLessonsKey = user?.completedLessons?.join(",") || "";

  useEffect(() => {
    if (user?.completedLessons) {
      setCompletedLessonIds(user.completedLessons);
    }
  }, [completedLessonsKey]);

  // Handle selecting a lesson
  const handleSelectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setSandboxCode(lesson.exampleCode);
    setTryCode(lesson.tryItYourselfStarter);
    setExecutionOutput([]);
    setTryResult(null);
    setSelectedAnswers({});
    setMentorInput("");
    setMentorResponse(null);
  };

  // Run Pyodide Code
  const handleRunSandbox = async () => {
    setIsExecuting(true);
    setExecutionOutput(["[Pyodide Runtime Initializing...]"]);

    try {
      const pyodide = await initPyodide();
      const logs: string[] = [];

      pyodide.setStdout({
        batched: (str: any) => logs.push(decodePythonOutput(str))
      });

      await pyodide.runPythonAsync(sandboxCode);

      setExecutionOutput(logs.length > 0 ? logs : ["Code executed successfully (no stdout produced)."]);
    } catch (err: any) {
      setExecutionOutput([`Execution Error: ${err.message || String(err)}`]);
    } finally {
      setIsExecuting(false);
    }
  };

  // Verify "Try It Yourself" Task
  const handleVerifyTryIt = async () => {
    if (!activeLesson) return;
    setIsExecuting(true);
    setTryResult(null);

    try {
      const pyodide = await initPyodide();
      const logs: string[] = [];

      pyodide.setStdout({
        batched: (str: any) => logs.push(decodePythonOutput(str))
      });

      // Run user task code
      await pyodide.runPythonAsync(tryCode);

      // Run test assertion
      if (activeLesson.tryItYourselfAssertion && activeLesson.tryItYourselfAssertion !== "pass") {
        await pyodide.runPythonAsync(activeLesson.tryItYourselfAssertion);
      }

      setTryResult({
        success: true,
        message: "Great work! Task verified successfully."
      });

      // Mark lesson completed in backend & state
      if (!completedLessonIds.includes(activeLesson.id)) {
        const updated = [...completedLessonIds, activeLesson.id];
        setCompletedLessonIds(updated);

        // Sync with server
        fetch(`/api/progress/${user.id}/update`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ completedLessons: updated })
        }).then(res => res.json()).then(data => {
          if (data && data.user) onUserUpdate(data.user);
        }).catch(err => console.error("Progress update error:", err));
      }

    } catch (err: any) {
      setTryResult({
        success: false,
        message: `Verification Failed: ${err.message || "Task assertion did not pass. Check your code!"}`
      });
    } finally {
      setIsExecuting(false);
    }
  };

  // Ask AI Mentor
  const handleAskMentor = async (customQuery?: string) => {
    const query = customQuery || mentorInput;
    if (!query.trim() || isMentorThinking || !activeLesson) return;

    setIsMentorThinking(true);
    setMentorResponse(null);
    if (!customQuery) setMentorInput("");

    try {
      const res = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSection: "learn",
          section: "learn",
          messages: [{ role: "user", content: query }],
          activeLesson: {
            id: activeLesson.id,
            title: activeLesson.title,
            group: activeLesson.group,
            step: "Interactive Probing Inquiry",
            prompt: activeLesson.tryItYourselfPrompt,
            mentorQuestion: activeLesson.mentorQuestion
          },
          code: sandboxCode,
          executionOutput: executionOutput.join("\n")
        })
      });
      const data = await res.json();
      if (data && data.message) {
        setMentorResponse(data.message);
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          setMentorSuggestions(data.suggestions);
        }
      } else {
        throw new Error("No response");
      }
    } catch (err) {
      setMentorResponse("Great curiosity! Modifying inputs step by step in the sandbox above helps build solid data intuition.");
    } finally {
      setIsMentorThinking(false);
    }
  };

  const filteredLessons = academyLessons.filter(l => l.group === selectedGroup);
  const totalCompleted = completedLessonIds.length;
  const totalLessons = academyLessons.length;

  return (
    <div className="space-y-6 text-slate-900 dark:text-slate-100 font-sans pb-12">
      {!activeLesson ? (
        <LearningJourney3D
          user={user}
          completedLessonIds={completedLessonIds}
          onSelectLesson={handleSelectLesson}
          onNavigateToShowcase={() => onNavigate('portfolio')}
        />
      ) : (
        /* VIEW MODE 2: ACTIVE 6-STEP LESSON FLOW */
        <div className="space-y-6 animate-fadeIn">
          
          {/* Top Back Navigation & Progress */}
          <div className="flex items-center justify-between bg-white dark:bg-[#0F172A] p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs">
            <button
              onClick={() => setActiveLesson(null)}
              className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-cyan-600 dark:hover:text-cyan-300 font-bold transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back to Learning Journey</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-500 dark:text-slate-400">Topic:</span>
              <span className="text-slate-900 dark:text-white font-bold">{activeLesson.title}</span>
              {completedLessonIds.includes(activeLesson.id) && (
                <span className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-300 dark:border-emerald-500/30">
                  ✔ Completed
                </span>
              )}
            </div>
          </div>

          {/* STEP 1: INTRODUCTION */}
          <div className="bg-white dark:bg-[#0F172A] p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 text-xs font-bold font-mono uppercase tracking-wider">
              <span className="p-1 bg-cyan-100 dark:bg-cyan-500/20 rounded">Step 1</span>
              <span>Introduction</span>
            </div>
            <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-sans">
              {activeLesson.shortIntro}
            </p>
          </div>

          {/* STEP 2: VISUAL EXPLANATION */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 text-xs font-bold font-mono uppercase tracking-wider px-1">
              <span className="p-1 bg-purple-100 dark:bg-purple-500/20 rounded">Step 2</span>
              <span>Visual Explanation</span>
            </div>
            <RenderVisualExplanation visualType={activeLesson.visualType} title={activeLesson.title} />
          </div>

          {/* STEP 3: INTERACTIVE EXAMPLE */}
          <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold font-mono uppercase tracking-wider">
                <span className="p-1 bg-emerald-100 dark:bg-emerald-500/20 rounded">Step 3</span>
                <span>Interactive Example</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(sandboxCode);
                    } catch {
                      const t = document.createElement("textarea");
                      t.value = sandboxCode;
                      document.body.appendChild(t);
                      t.select();
                      document.execCommand("copy");
                      document.body.removeChild(t);
                    }
                    setCopiedSandbox(true);
                    setTimeout(() => setCopiedSandbox(false), 2000);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer ${
                    copiedSandbox 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-700" 
                      : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-white/10"
                  }`}
                  title="Copy Sandbox Code to Clipboard"
                >
                  {copiedSandbox ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedSandbox ? "Copied ✓" : "Copy"}</span>
                </button>
                <button
                  onClick={() => onNavigate('playground', undefined, sandboxCode)}
                  className="px-3 py-1.5 bg-[#EAF5FF] dark:bg-[#102A46] hover:bg-blue-100 dark:hover:bg-[#16243A] text-[#0756B8] dark:text-[#3BA0FF] text-xs font-bold rounded-xl flex items-center gap-1.5 border border-[#0A84E3]/20 transition-all cursor-pointer"
                  title="Open this snippet in the AI Coding Lab"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Try in Code Lab &rarr;</span>
                </button>
                <button
                  onClick={handleRunSandbox}
                  disabled={isExecuting}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isExecuting ? "Executing..." : "Run Sandbox Code"}</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              Modify the code values below and click <strong>Run Sandbox Code</strong> to observe outputs immediately:
            </p>

            <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-white/10 bg-[#1E293B]">
              <Editor
                height="180px"
                defaultLanguage="python"
                theme="vs-dark"
                value={sandboxCode}
                onChange={(val) => setSandboxCode(val || "")}
                options={{
                  fontSize: 13,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  lineNumbers: "on"
                }}
              />
            </div>

            {/* Console Execution Output Terminal */}
            {executionOutput.length > 0 && (
              <div className="p-3.5 bg-slate-900 dark:bg-[#080C14] rounded-xl border border-emerald-500/30 font-mono text-xs text-emerald-300 space-y-1">
                <div className="text-[10px] text-slate-400 font-bold uppercase border-b border-slate-800 dark:border-white/5 pb-1 mb-2">
                  Terminal Stdout Output:
                </div>
                {executionOutput.map((line, idx) => (
                  <div key={idx} className="whitespace-pre-wrap">{line}</div>
                ))}
              </div>
            )}
          </div>

          {/* STEP 4: TRY IT YOURSELF */}
          <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-cyan-300 dark:border-cyan-500/30 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 text-xs font-bold font-mono uppercase tracking-wider">
                <span className="p-1 bg-cyan-100 dark:bg-cyan-500/20 rounded">Step 4</span>
                <span>Try It Yourself (&lt; 3 Min Task)</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(tryCode);
                    } catch {
                      const t = document.createElement("textarea");
                      t.value = tryCode;
                      document.body.appendChild(t);
                      t.select();
                      document.execCommand("copy");
                      document.body.removeChild(t);
                    }
                    setCopiedTry(true);
                    setTimeout(() => setCopiedTry(false), 2000);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg flex items-center gap-1.5 border transition-all cursor-pointer ${
                    copiedTry 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-700" 
                      : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:white border-slate-200 dark:border-white/10"
                  }`}
                  title="Copy Code to Clipboard"
                >
                  {copiedTry ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedTry ? "Copied ✓" : "Copy"}</span>
                </button>
                <span className="text-[10px] font-mono bg-cyan-50 dark:bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-200 dark:border-cyan-400/20 font-bold">
                  Quick Hands-On
                </span>
              </div>
            </div>

            <p className="text-xs text-cyan-900 dark:text-cyan-200 font-medium">
              Task Prompt: <strong>{activeLesson.tryItYourselfPrompt}</strong>
            </p>

            <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-white/10 bg-[#1E293B]">
              <Editor
                height="160px"
                defaultLanguage="python"
                theme="vs-dark"
                value={tryCode}
                onChange={(val) => setTryCode(val || "")}
                options={{
                  fontSize: 13,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleVerifyTryIt}
                disabled={isExecuting}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Verify Solution</span>
              </button>

              {tryResult && (
                <div className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  tryResult.success 
                    ? "bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-500 text-emerald-900 dark:text-emerald-300" 
                    : "bg-rose-50 dark:bg-rose-950/80 border-rose-300 dark:border-rose-500 text-rose-900 dark:text-rose-300"
                }`}>
                  {tryResult.success ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <span>{tryResult.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* STEP 5: QUICK CHECK */}
          <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-xs font-bold font-mono uppercase tracking-wider border-b border-slate-200 dark:border-white/10 pb-3">
              <span className="p-1 bg-amber-100 dark:bg-amber-500/20 rounded">Step 5</span>
              <span>Quick Check (2 Conceptual Questions)</span>
            </div>

            <div className="space-y-4">
              {activeLesson.quickCheckQuestions.map((q, qIdx) => {
                const selectedOpt = selectedAnswers[qIdx];
                return (
                  <div key={qIdx} className="p-4 bg-slate-50 dark:bg-[#1E293B]/80 rounded-xl border border-slate-200 dark:border-white/5 space-y-2">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Q{qIdx + 1}: {q.question}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = selectedOpt === oIdx;
                        const isCorrect = oIdx === q.correctIdx;
                        return (
                          <button
                            key={oIdx}
                            onClick={() => setSelectedAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                            className={`p-2.5 rounded-lg text-xs text-left font-mono transition-all border cursor-pointer ${
                              selectedOpt !== undefined
                                ? isCorrect
                                  ? "bg-emerald-100 dark:bg-emerald-950/80 border-emerald-400 dark:border-emerald-500 text-emerald-900 dark:text-emerald-300 font-bold"
                                  : isChosen
                                    ? "bg-rose-100 dark:bg-rose-950/80 border-rose-400 dark:border-rose-500 text-rose-900 dark:text-rose-300"
                                    : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-white/5 text-slate-400 dark:text-slate-500"
                                : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/30"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOpt !== undefined && (
                      <p className="text-[11px] text-cyan-800 dark:text-cyan-300 pt-1 font-sans">
                        💡 {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 6: KEY TAKEAWAYS */}
          <div className="bg-white dark:bg-[#0F172A] p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 text-xs font-bold font-mono uppercase tracking-wider border-b border-slate-200 dark:border-white/10 pb-3">
              <span className="p-1 bg-blue-100 dark:bg-blue-500/20 rounded">Step 6</span>
              <span>Key Takeaways</span>
            </div>

            <ul className="space-y-2">
              {activeLesson.keyTakeaways.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <Check className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI MENTOR COACH PANEL */}
          <div className="bg-white dark:bg-[#172033] p-6 rounded-2xl border border-[#E2E8F0] dark:border-[#263449] space-y-4 relative overflow-hidden shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#263449] pb-3">
              <BrainCircuit className="h-5 w-5 text-[#3B82F6] dark:text-[#60A5FA]" />
              <div>
                <h4 className="font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">AI Mentor Probing Inquiry</h4>
                <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">Guiding curiosity rather than revealing raw answers</p>
              </div>
            </div>

            <p className="text-xs text-slate-800 dark:text-[#F8FAFC] font-medium leading-relaxed bg-[#F1F5F9] dark:bg-[#0B1220] p-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#263449]">
              "{activeLesson.mentorQuestion}"
            </p>

            {/* Dynamic Socratic Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {mentorSuggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAskMentor(sug)}
                  disabled={isMentorThinking}
                  className="text-[11px] font-semibold bg-[#F1F5F9] dark:bg-[#0B1220] hover:bg-[#E2E8F0] dark:hover:bg-[#1E293B] text-[#2563EB] dark:text-[#60A5FA] px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#263449] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {sug}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={mentorInput}
                onChange={(e) => setMentorInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAskMentor()}
                placeholder="Type your hypothesis or ask a guiding question..."
                className="flex-1 bg-white dark:bg-[#0B1220] border border-slate-300 dark:border-[#263449] text-xs text-[#0F172A] dark:text-[#F8FAFC] px-3.5 py-2 rounded-xl font-sans focus:border-[#2563EB] focus:outline-none"
              />
              <button
                onClick={() => handleAskMentor()}
                disabled={isMentorThinking}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] text-xs font-bold text-white rounded-xl flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{isMentorThinking ? "Evaluating..." : "Submit Thought"}</span>
              </button>
            </div>

            {mentorResponse && (
              <div className="p-4 bg-[#EFF6FF] dark:bg-[#0B1220] rounded-xl border border-[#DBEAFE] dark:border-[#263449] text-xs text-[#2563EB] dark:text-[#60A5FA] leading-relaxed font-sans animate-fadeIn">
                <span className="font-bold text-[#2563EB] dark:text-[#60A5FA] block mb-1">🤖 AI Mentor Feedback:</span>
                {mentorResponse}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
