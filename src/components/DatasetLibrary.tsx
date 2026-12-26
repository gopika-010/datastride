import React, { useState, useEffect, useMemo, useRef } from "react";
import { 
  Search, 
  Database, 
  Filter, 
  Sparkles, 
  Check, 
  ExternalLink, 
  FileSpreadsheet, 
  FileCode, 
  Tag, 
  Layers, 
  ArrowRight, 
  X, 
  Upload, 
  AlertCircle, 
  Loader2, 
  Table2, 
  Info, 
  TrendingUp, 
  BookOpen, 
  Flame, 
  CheckCircle2, 
  ChevronRight, 
  RefreshCw, 
  Eye, 
  Play
} from "lucide-react";
import { ALL_PRELOADED_DATASETS, PreloadedDatasetDef } from "../data/preloadedDatasets";
import { DatasetUploadErrorCard } from "./StandardErrors";

export interface DatasetItem {
  id: string;
  name: string;
  category: string;
  description: string;
  rows?: number;
  cols?: number;
  format: "CSV" | "XLSX" | "Tabular";
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  source: "Hugging Face" | "Data Stride Curated" | "User Upload" | "Public OpenData";
  isRecommended?: boolean;
  csvData?: string;
  binaryData?: Uint8Array;
  isExcel?: boolean;
  huggingFaceId?: string;
  downloads?: number;
  likes?: number;
  previewRows?: Record<string, any>[];
  columnsList?: { name: string; type: string }[];
}

interface DatasetLibraryProps {
  activeDatasetId?: string;
  onSelectDataset: (dataset: DatasetItem, autoRunHead?: boolean) => void;
  onClose?: () => void;
  isDark?: boolean;
}

// Built-in Beginner & Curated Catalog mapping from ALL_PRELOADED_DATASETS
const BUILTIN_RECOMMENDED: DatasetItem[] = [
  {
    id: "iris_dataset",
    name: "Iris Species",
    category: "Machine Learning",
    description: "Classic 150-sample multivariate dataset of iris flowers with sepal and petal measurements across setosa, versicolor, and virginica species.",
    rows: 150,
    cols: 5,
    format: "CSV",
    difficulty: "Beginner",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `sepal_length,sepal_width,petal_length,petal_width,species
5.1,3.5,1.4,0.2,setosa
4.9,3.0,1.4,0.2,setosa
4.7,3.2,1.3,0.2,setosa
4.6,3.1,1.5,0.2,setosa
5.0,3.6,1.4,0.2,setosa
7.0,3.2,4.7,1.4,versicolor
6.4,3.2,4.5,1.5,versicolor
6.9,3.1,4.9,1.5,versicolor
5.5,2.3,4.0,1.3,versicolor
6.5,2.8,4.6,1.5,versicolor
6.3,3.3,6.0,2.5,virginica
5.8,2.7,5.1,1.9,virginica
7.1,3.0,5.9,2.1,virginica
6.3,2.9,5.6,1.8,virginica
6.5,3.0,5.8,2.2,virginica`
  },
  {
    id: "titanic_dataset",
    name: "Titanic Passenger Survival",
    category: "Healthcare",
    description: "Passenger demographics, class tickets, fares, ages, and survival outcomes aboard the Titanic for classification and data cleaning.",
    rows: 891,
    cols: 7,
    format: "CSV",
    difficulty: "Beginner",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `PassengerId,Survived,Pclass,Name,Sex,Age,Fare
1,0,3,Braund Mr. Owen Harris,male,22,7.25
2,1,1,Cumings Mrs. John Bradley,female,38,71.28
3,1,3,Heikkinen Miss. Laina,female,26,7.925
4,1,1,Futrelle Mrs. Jacques Heath,female,35,53.1
5,0,3,Allen Mr. William Henry,male,35,8.05
6,0,3,Moran Mr. James,male,28,8.45
7,0,1,McCarthy Mr. Timothy J,male,54,51.8625
8,0,3,Palsson Master. Gosta Leonard,male,2,21.075
9,1,3,Johnson Mrs. Oscar W,female,27,11.1333
10,1,2,Nasser Mrs. Nicholas,female,14,30.0708`
  },
  {
    id: "diabetes_dataset",
    name: "Pima Indians Diabetes",
    category: "Healthcare",
    description: "Clinical patient diagnostics including glucose concentrations, blood pressure, BMI, insulin, age, and binary diabetes outcomes.",
    rows: 768,
    cols: 5,
    format: "CSV",
    difficulty: "Beginner",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `Glucose,BloodPressure,BMI,Age,Outcome
148,72,33.6,50,1
85,66,26.6,31,0
183,64,23.3,32,1
89,66,28.1,21,0
137,40,43.1,33,1
103,116,25.6,30,0
197,70,30.5,53,1
115,0,35.3,29,0
171,110,0.0,26,1
158,76,31.6,28,0`
  },
  {
    id: "retail_sales_dataset",
    name: "Retail Sales & Revenue",
    category: "Retail",
    description: "Multi-channel retail store sales transactions, product categories, unit prices, shipping lead times, and customer satisfaction ratings.",
    rows: 1000,
    cols: 6,
    format: "CSV",
    difficulty: "Intermediate",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `OrderID,Product,Category,Revenue,Rating,DaysToShip
101,Laptop,Electronics,1200,4.8,3
102,Headphones,Electronics,150,4.2,2
103,Coffee Maker,Home,89,4.5,5
104,Desk Chair,Furniture,250,3.9,7
105,Sneakers,Apparel,110,4.7,1
106,Smart Watch,Electronics,350,4.6,2
107,Blender,Home,65,4.1,4
108,Backpack,Apparel,45,4.4,2
109,Monitor 4K,Electronics,420,4.9,3
110,Standing Desk,Furniture,550,4.8,6`
  },
  {
    id: "student_performance_dataset",
    name: "Student Exam Performance",
    category: "Education",
    description: "Academic performance scores across Math, Reading, Writing, study hours, attendance rate, and parental education levels.",
    rows: 500,
    cols: 6,
    format: "CSV",
    difficulty: "Beginner",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `StudentID,Gender,StudyHours,MathScore,ReadingScore,WritingScore
S101,Female,6.5,88,92,90
S102,Male,4.2,74,68,70
S103,Female,8.0,95,98,96
S104,Male,3.0,62,55,58
S105,Female,5.5,81,84,82
S106,Male,7.2,90,87,88
S107,Male,2.5,58,64,60
S108,Female,6.0,79,82,85
S109,Female,8.5,92,90,94
S110,Male,4.0,69,73,71`
  },
  {
    id: "customer_churn_dataset",
    name: "Customer Churn Telecom",
    category: "Business",
    description: "Customer subscription duration, monthly charges, contract type, internet service, total payments, and churn departure status.",
    rows: 1200,
    cols: 6,
    format: "CSV",
    difficulty: "Intermediate",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `CustomerID,TenureMonths,Contract,MonthlyCharges,TotalCharges,Churn
C101,12,Month-to-month,65.5,786.0,Yes
C102,34,One year,54.2,1842.8,No
C103,2,Month-to-month,89.1,178.2,Yes
C104,45,Two year,45.0,2025.0,No
C105,8,Month-to-month,70.3,562.4,Yes
C106,60,Two year,85.5,5130.0,No
C107,18,One year,62.0,1116.0,No
C108,3,Month-to-month,95.2,285.6,Yes
C109,24,One year,50.4,1209.6,No
C110,72,Two year,105.0,7560.0,No`
  },
  {
    id: "netflix_dataset",
    name: "Netflix Catalog Titles",
    category: "Technology",
    description: "Movies and TV series catalog, directors, cast, release years, duration, ratings, and genre tags for exploratory analysis.",
    rows: 8807,
    cols: 5,
    format: "CSV",
    difficulty: "Beginner",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `Title,Type,ReleaseYear,Rating,Duration
Stranger Things,TV Show,2016,TV-MA,4 Seasons
The Crown,TV Show,2016,TV-MA,6 Seasons
Inception,Movie,2010,PG-13,148 min
Breaking Bad,TV Show,2008,TV-MA,5 Seasons
Interstellar,Movie,2014,PG-13,169 min
Black Mirror,TV Show,2011,TV-MA,6 Seasons
The Queen's Gambit,TV Show,2020,TV-MA,1 Season
The Matrix,Movie,1999,R,136 min
Pulp Fiction,Movie,1994,R,154 min
Ozark,TV Show,2017,TV-MA,4 Seasons`
  },
  {
    id: "crypto_market_dataset",
    name: "Financial Crypto Markets",
    category: "Finance",
    description: "Daily trading volume, open, high, low, close prices, and 24-hour volatility trends across major cryptocurrency assets.",
    rows: 500,
    cols: 6,
    format: "CSV",
    difficulty: "Intermediate",
    source: "Data Stride Curated",
    isRecommended: true,
    csvData: `Date,Symbol,OpenPrice,HighPrice,LowPrice,ClosePrice,VolumeUSD
2026-08-01,BTC,64200,65800,63900,65400,28400000
2026-08-02,BTC,65400,66200,64800,65900,24100000
2026-08-03,BTC,65900,66700,65100,66300,31200000
2026-08-01,ETH,3420,3510,3380,3480,14200000
2026-08-02,ETH,3480,3560,3440,3530,12800000
2026-08-03,ETH,3530,3610,3500,3590,16500000
2026-08-01,SOL,175,184,171,182,8900000
2026-08-02,SOL,182,189,178,186,7600000`
  }
];

// Combine built-in datasets with ALL_PRELOADED_DATASETS
function getCuratedDatasets(): DatasetItem[] {
  const map = new Map<string, DatasetItem>();
  
  // 1. Add our primary recommended list
  BUILTIN_RECOMMENDED.forEach(item => map.set(item.id, item));

  // 2. Add from ALL_PRELOADED_DATASETS
  ALL_PRELOADED_DATASETS.forEach((p: PreloadedDatasetDef) => {
    if (!map.has(p.id)) {
      let category = "Technology";
      const nameLower = p.name.toLowerCase();
      if (nameLower.includes("sales") || nameLower.includes("churn") || nameLower.includes("employee")) category = "Business";
      else if (nameLower.includes("finance") || nameLower.includes("stock") || nameLower.includes("crypto") || nameLower.includes("transaction")) category = "Finance";
      else if (nameLower.includes("patient") || nameLower.includes("sensor") || nameLower.includes("health") || nameLower.includes("heart")) category = "Healthcare";
      else if (nameLower.includes("student") || nameLower.includes("marks") || nameLower.includes("grade")) category = "Education";
      else if (nameLower.includes("retail") || nameLower.includes("store") || nameLower.includes("cart") || nameLower.includes("order")) category = "Retail";
      else if (p.module === "Machine Learning Basics") category = "Machine Learning";

      map.set(p.id, {
        id: p.id,
        name: p.name,
        category,
        description: p.description,
        rows: p.rowsCount,
        cols: p.colsCount,
        format: "CSV",
        difficulty: p.difficulty,
        source: "Data Stride Curated",
        isRecommended: false,
        csvData: p.csvText
      });
    }
  });

  return Array.from(map.values());
}

export default function DatasetLibrary({
  activeDatasetId,
  onSelectDataset,
  onClose,
  isDark = false
}: DatasetLibraryProps) {
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFormatFilter, setSelectedFormatFilter] = useState<string>("All");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("All");

  // Local & Remote Datasets
  const curatedDatasets = useMemo(() => getCuratedDatasets(), []);
  const [userUploadedDatasets, setUserUploadedDatasets] = useState<DatasetItem[]>([]);
  const [remoteHuggingFaceResults, setRemoteHuggingFaceResults] = useState<DatasetItem[]>([]);
  
  // Search Loading / Error
  const [isSearchingRemote, setIsSearchingRemote] = useState(false);
  const [remoteSearchError, setRemoteSearchError] = useState<string | null>(null);

  // Preview Modal / Sidepanel State
  const [previewDataset, setPreviewDataset] = useState<DatasetItem | null>(null);
  const [previewDataLoading, setPreviewDataLoading] = useState(false);
  const [previewDataError, setPreviewDataError] = useState<string | null>(null);

  // File Upload State
  const [uploadError, setUploadError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load any previously saved user datasets from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("datastride_custom_datasets") || localStorage.getItem("learnpulse_custom_datasets");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setUserUploadedDatasets(parsed);
        }
      }
    } catch {
      // noop
    }
  }, []);

  // Save custom datasets to localStorage
  const saveCustomDatasets = (list: DatasetItem[]) => {
    setUserUploadedDatasets(list);
    try {
      localStorage.setItem("datastride_custom_datasets", JSON.stringify(list));
    } catch {
      // noop
    }
  };

  // Real Hugging Face Search Integration
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed || trimmed.length < 2) {
      setRemoteHuggingFaceResults([]);
      setIsSearchingRemote(false);
      setRemoteSearchError(null);
      return;
    }

    const abortController = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearchingRemote(true);
      setRemoteSearchError(null);

      try {
        // Query Hugging Face Dataset Hub API via our backend proxy
        const res = await fetch(`/api/datasets/search?query=${encodeURIComponent(trimmed)}&limit=15`, {
          signal: abortController.signal
        });

        if (!res.ok) {
          throw new Error(`Dataset search server responded with status: ${res.status}`);
        }

        const data = await res.json();
        if (data && Array.isArray(data.results)) {
          const transformed: DatasetItem[] = data.results.map((item: any) => ({
            id: `hf_${item.id || item._id}`,
            huggingFaceId: item.id || item._id,
            name: item.name || item.id,
            category: item.category || (item.tags?.some((t: string) => t.includes("finance")) ? "Finance" : item.tags?.some((t: string) => t.includes("health")) ? "Healthcare" : "Technology"),
            description: item.description || `Hugging Face public dataset '${item.id}'. Ready for exploratory analysis in Python.`,
            rows: item.rows || item.numRows,
            cols: item.cols || item.numCols,
            format: (item.format || "CSV").toUpperCase() as any,
            difficulty: "Intermediate",
            source: "Hugging Face",
            isRecommended: false,
            downloads: item.downloads,
            likes: item.likes,
            csvData: item.csvSample || item.csvText
          }));
          setRemoteHuggingFaceResults(transformed);
        } else {
          setRemoteHuggingFaceResults([]);
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.warn("Dataset search warning (falling back gracefully):", err);
          setRemoteSearchError("Hugging Face live search currently experiencing high traffic. Showing curated matching datasets.");
          setRemoteHuggingFaceResults([]);
        }
      } finally {
        setIsSearchingRemote(false);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      abortController.abort();
    };
  }, [searchQuery]);

  // Combine all available datasets for filtering
  const allDatasetList = useMemo(() => {
    const list: DatasetItem[] = [
      ...userUploadedDatasets,
      ...curatedDatasets,
      ...remoteHuggingFaceResults
    ];

    // Deduplicate by ID
    const seen = new Set<string>();
    return list.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [userUploadedDatasets, curatedDatasets, remoteHuggingFaceResults]);

  // Filtered Datasets calculation
  const filteredDatasets = useMemo(() => {
    let result = allDatasetList;
    const q = searchQuery.toLowerCase().trim();

    // 1. Text Search Filter (name, description, category, source)
    if (q) {
      result = result.filter(ds => 
        ds.name.toLowerCase().includes(q) ||
        ds.description.toLowerCase().includes(q) ||
        ds.category.toLowerCase().includes(q) ||
        ds.source.toLowerCase().includes(q)
      );
    }

    // 2. Format Filter
    if (selectedFormatFilter !== "All") {
      if (selectedFormatFilter === "CSV") {
        result = result.filter(ds => ds.format === "CSV" || !ds.isExcel);
      } else if (selectedFormatFilter === "XLSX") {
        result = result.filter(ds => ds.format === "XLSX" || ds.isExcel);
      } else if (selectedFormatFilter === "Tabular") {
        result = result.filter(ds => ds.format === "CSV" || ds.format === "Tabular" || ds.format === "XLSX");
      } else if (selectedFormatFilter === "Beginner") {
        result = result.filter(ds => ds.difficulty === "Beginner");
      } else if (selectedFormatFilter === "Intermediate") {
        result = result.filter(ds => ds.difficulty === "Intermediate" || ds.difficulty === "Advanced");
      }
    }

    // 3. Category Filter
    if (selectedCategoryFilter !== "All") {
      result = result.filter(ds => ds.category.toLowerCase() === selectedCategoryFilter.toLowerCase());
    }

    return result;
  }, [allDatasetList, searchQuery, selectedFormatFilter, selectedCategoryFilter]);

  // Separate into Recommended vs Search Discovery
  const recommendedList = useMemo(() => {
    return filteredDatasets.filter(ds => ds.isRecommended || ds.source === "User Upload");
  }, [filteredDatasets]);

  const otherDatasetsList = useMemo(() => {
    return filteredDatasets.filter(ds => !ds.isRecommended && ds.source !== "User Upload");
  }, [filteredDatasets]);

  // Parse CSV text into preview table rows and column headers
  const parseCsvPreview = (csvText: string) => {
    if (!csvText) return { rows: [], columns: [] };
    const lines = csvText.trim().split("\n").filter(l => l.trim().length > 0);
    if (lines.length === 0) return { rows: [], columns: [] };

    const headers = lines[0].split(",").map(h => h.trim().replace(/^["']|["']$/g, ""));
    const rows = lines.slice(1, 10).map((line, rIdx) => {
      const vals = line.split(",").map(v => v.trim().replace(/^["']|["']$/g, ""));
      const rowObj: Record<string, any> = { _id: rIdx };
      headers.forEach((h, cIdx) => {
        rowObj[h] = vals[cIdx] !== undefined ? vals[cIdx] : "";
      });
      return rowObj;
    });

    const columns = headers.map(h => {
      // Detect simple type from first non-empty row
      const sampleVal = rows.find(r => r[h] !== "")?.[h];
      const isNum = sampleVal !== undefined && !isNaN(Number(sampleVal)) && sampleVal !== "";
      return {
        name: h,
        type: isNum ? "numeric (float/int)" : "categorical (object)"
      };
    });

    return { rows, columns };
  };

  // Preview Dataset Click Handler
  const handleOpenPreview = async (dataset: DatasetItem) => {
    setPreviewDataset(dataset);
    setPreviewDataError(null);

    // If CSV data is already local
    if (dataset.csvData) {
      const parsed = parseCsvPreview(dataset.csvData);
      setPreviewDataset({
        ...dataset,
        previewRows: parsed.rows,
        columnsList: parsed.columns
      });
      return;
    }

    // If it's a Hugging Face remote dataset without loaded sample
    if (dataset.huggingFaceId) {
      setPreviewDataLoading(true);
      try {
        const res = await fetch(`/api/datasets/preview?huggingFaceId=${encodeURIComponent(dataset.huggingFaceId)}`);
        if (!res.ok) throw new Error("Could not fetch remote dataset sample.");
        const data = await res.json();
        
        if (data.csvText) {
          const parsed = parseCsvPreview(data.csvText);
          setPreviewDataset({
            ...dataset,
            csvData: data.csvText,
            rows: data.rows || dataset.rows,
            cols: data.cols || dataset.cols,
            previewRows: parsed.rows,
            columnsList: parsed.columns
          });
        } else {
          setPreviewDataError("No direct table preview available for this dataset format.");
        }
      } catch (err: any) {
        setPreviewDataError("Live preview table unavailable. You can still load and explore this dataset directly in Python.");
      } finally {
        setPreviewDataLoading(false);
      }
    }
  };

  // Upload Dataset Handler (.csv & .xlsx)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(false);
    const fileName = file.name;
    const isCsv = fileName.toLowerCase().endsWith(".csv");
    const isExcel = fileName.toLowerCase().endsWith(".xlsx") || fileName.toLowerCase().endsWith(".xls");

    if (!isCsv && !isExcel) {
      setUploadError(true);
      return;
    }

    const reader = new FileReader();

    if (isCsv) {
      reader.onload = (evt) => {
        try {
          const csvText = evt.target?.result as string;
          if (!csvText || csvText.trim().length === 0) {
            setUploadError(true);
            return;
          }

          const parsed = parseCsvPreview(csvText);
          const linesCount = csvText.trim().split("\n").length - 1;
          const colsCount = parsed.columns.length;

          const newDs: DatasetItem = {
            id: `user_ds_${Date.now()}`,
            name: fileName.replace(/\.[^/.]+$/, ""),
            category: "User Upload",
            description: `User uploaded CSV dataset containing ${linesCount} rows and ${colsCount} columns.`,
            rows: Math.max(1, linesCount),
            cols: colsCount,
            format: "CSV",
            difficulty: "Intermediate",
            source: "User Upload",
            csvData: csvText,
            previewRows: parsed.rows,
            columnsList: parsed.columns
          };

          const updated = [newDs, ...userUploadedDatasets];
          saveCustomDatasets(updated);
          
          // Open preview modal immediately to verify
          setPreviewDataset(newDs);
        } catch {
          setUploadError(true);
        }
      };
      reader.readAsText(file);
    } else {
      // Excel handling
      reader.onload = (evt) => {
        try {
          const arrayBuffer = evt.target?.result as ArrayBuffer;
          const uint8Array = new Uint8Array(arrayBuffer);

          const newDs: DatasetItem = {
            id: `user_ds_${Date.now()}`,
            name: fileName.replace(/\.[^/.]+$/, ""),
            category: "User Upload",
            description: `User uploaded Excel spreadsheet (.xlsx). Automatically parsed into pandas via openpyxl.`,
            format: "XLSX",
            difficulty: "Intermediate",
            source: "User Upload",
            binaryData: uint8Array,
            isExcel: true
          };

          const updated = [newDs, ...userUploadedDatasets];
          saveCustomDatasets(updated);
          setPreviewDataset(newDs);
        } catch {
          setUploadError(true);
        }
      };
      reader.readAsArrayBuffer(file);
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Primary Action: Load & Mount into Code Lab
  const handleUseDataset = (dataset: DatasetItem) => {
    onSelectDataset(dataset, true);
    if (previewDataset) setPreviewDataset(null);
    if (onClose) onClose();
  };

  return (
    <div className="w-full space-y-6">
      
      {/* ======================================================== */}
      {/* 1. HEADER: DISCOVER DATASETS */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#0A84E3]/10 dark:bg-[#0A84E3]/20 rounded-xl text-[#0A84E3]">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#14213D] dark:text-white tracking-tight uppercase">
                DATASETS
              </h1>
              <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC]">
                Find a dataset, explore it, and start experimenting.
              </p>
            </div>
          </div>
        </div>

        {/* Upload Dataset Action */}
        <div className="flex items-center gap-3">
          <label className="px-4 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white font-extrabold text-xs rounded-xl shadow-md shadow-[#0A84E3]/20 flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
            <Upload className="h-4 w-4" />
            <span>Upload Dataset</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv, .xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {uploadError && (
        <DatasetUploadErrorCard
          onChooseAnother={() => {
            setUploadError(false);
            fileInputRef.current?.click();
          }}
        />
      )}

      {/* ======================================================== */}
      {/* 2. SEARCH BAR & FILTERS */}
      {/* ======================================================== */}
      <div className="bg-white dark:bg-[#111C2E] p-4 sm:p-5 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4">
        
        {/* Prominent Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="h-4 w-4 text-[#0A84E3]" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search datasets by name, topic, or keyword… (e.g. Titanic, Iris, Sales, Healthcare)"
            className="w-full pl-10 pr-10 py-3 bg-[#F8FBFF] dark:bg-[#16243A] border border-[#DCE8F5] dark:border-[#243650] rounded-2xl text-xs sm:text-sm font-medium text-[#14213D] dark:text-white placeholder-[#526B8A]/60 dark:placeholder-[#A8B7CC]/60 focus:outline-none focus:border-[#0A84E3] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Pills: Format & Suitability */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-[#526B8A] dark:text-[#A8B7CC] mr-1 flex items-center gap-1">
            <Filter className="h-3 w-3" /> Format & Level:
          </span>
          {["All", "Tabular", "CSV", "XLSX", "Beginner", "Intermediate"].map((filter) => {
            const isSelected = selectedFormatFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedFormatFilter(filter)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#0A84E3] text-white shadow-xs"
                    : "bg-[#F8FBFF] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#DCE8F5] dark:border-[#243650]">
          <span className="text-[11px] font-bold text-[#526B8A] dark:text-[#A8B7CC] mr-1 flex items-center gap-1">
            <Tag className="h-3 w-3" /> Domain:
          </span>
          {["All", "Business", "Finance", "Healthcare", "Education", "Retail", "Technology", "Machine Learning"].map((cat) => {
            const isSelected = selectedCategoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] border border-[#0A84E3]/40"
                    : "bg-[#F8FBFF] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SEARCH STATUS & RESULTS */}
      {/* ======================================================== */}
      {isSearchingRemote && (
        <div className="flex items-center justify-center gap-2 p-6 bg-white dark:bg-[#111C2E] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] text-[#0A84E3] text-xs font-bold animate-pulse">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Searching datasets across Hugging Face & Data Stride Library…</span>
        </div>
      )}

      {remoteSearchError && (
        <div className="p-3.5 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0" />
          <span>{remoteSearchError}</span>
        </div>
      )}

      {/* Empty State */}
      {!isSearchingRemote && filteredDatasets.length === 0 && (
        <div className="bg-white dark:bg-[#111C2E] p-10 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-[#16243A] flex items-center justify-center mx-auto text-slate-400">
            <Search className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-extrabold text-[#14213D] dark:text-white">
            No datasets found
          </h3>
          <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] max-w-sm mx-auto">
            Try another keyword or remove a filter to explore more datasets from the library.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedFormatFilter("All");
              setSelectedCategoryFilter("All");
            }}
            className="px-4 py-2 bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] text-xs font-bold rounded-xl border border-[#0A84E3]/20 hover:bg-[#0A84E3] hover:text-white transition-all cursor-pointer"
          >
            Reset Search & Filters
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. RECOMMENDED FOR LEARNING SECTION */}
      {/* ======================================================== */}
      {recommendedList.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#0A84E3]" />
              <h2 className="font-extrabold text-sm text-[#14213D] dark:text-white uppercase tracking-wider">
                Recommended for Learning
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[#526B8A] dark:text-[#A8B7CC]">
              {recommendedList.length} Starting Datasets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedList.map((ds) => {
              const isActive = activeDatasetId === ds.id;
              return (
                <div
                  key={ds.id}
                  className={`p-4 rounded-2xl bg-white dark:bg-[#111C2E] border transition-all flex flex-col justify-between space-y-3 shadow-xs hover:border-[#0A84E3] group ${
                    isActive
                      ? "border-[#0A84E3] ring-2 ring-[#0A84E3]/20"
                      : "border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                >
                  <div className="space-y-2">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-extrabold text-sm text-[#14213D] dark:text-white group-hover:text-[#0A84E3] transition-colors">
                            {ds.name}
                          </h3>
                          {isActive && (
                            <span className="px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-mono text-[9px] font-bold">
                              Active df
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                          {ds.category}
                        </span>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-[#F8FBFF] dark:bg-[#16243A] text-[9px] font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] shrink-0">
                        {ds.format}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] line-clamp-2 leading-relaxed">
                      {ds.description}
                    </p>

                    {/* Metadata pill metrics */}
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400 pt-1">
                      {ds.rows && ds.cols ? (
                        <span className="bg-slate-100 dark:bg-[#16243A] px-2 py-0.5 rounded">
                          {ds.rows.toLocaleString()} rows × {ds.cols} cols
                        </span>
                      ) : null}
                      {ds.difficulty && (
                        <span className={`px-2 py-0.5 rounded ${
                          ds.difficulty === "Beginner" 
                            ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400" 
                            : "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400"
                        }`}>
                          {ds.difficulty}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-[#DCE8F5] dark:border-[#243650]">
                    <button
                      onClick={() => handleOpenPreview(ds)}
                      className="flex-1 py-1.5 px-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#14213D] dark:text-white hover:text-[#0756B8] dark:hover:text-[#3BA0FF] text-xs font-bold rounded-xl border border-[#DCE8F5] dark:border-[#243650] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview Dataset</span>
                    </button>
                    
                    <button
                      onClick={() => handleUseDataset(ds)}
                      className="py-1.5 px-3 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                      title="Load into Code Lab as 'df'"
                    >
                      <span>Use Dataset</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. EXPLORE & DISCOVER DATASETS */}
      {/* ======================================================== */}
      {otherDatasetsList.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#0A84E3]" />
              <h2 className="font-extrabold text-sm text-[#14213D] dark:text-white uppercase tracking-wider">
                Explore & Discover Datasets
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[#526B8A] dark:text-[#A8B7CC]">
              {otherDatasetsList.length} Datasets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherDatasetsList.map((ds) => {
              const isActive = activeDatasetId === ds.id;
              return (
                <div
                  key={ds.id}
                  className={`p-4 rounded-2xl bg-white dark:bg-[#111C2E] border transition-all flex flex-col justify-between space-y-3 shadow-xs hover:border-[#0A84E3] group ${
                    isActive
                      ? "border-[#0A84E3] ring-2 ring-[#0A84E3]/20"
                      : "border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-extrabold text-sm text-[#14213D] dark:text-white group-hover:text-[#0A84E3] transition-colors">
                            {ds.name}
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                          {ds.category} • <span className="font-mono text-slate-500">{ds.source}</span>
                        </span>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-[#F8FBFF] dark:bg-[#16243A] text-[9px] font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] shrink-0">
                        {ds.format}
                      </span>
                    </div>

                    <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] line-clamp-2 leading-relaxed">
                      {ds.description}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400 pt-1">
                      {ds.rows && ds.cols ? (
                        <span className="bg-slate-100 dark:bg-[#16243A] px-2 py-0.5 rounded">
                          {ds.rows.toLocaleString()} rows × {ds.cols} cols
                        </span>
                      ) : null}
                      {ds.downloads ? (
                        <span className="bg-slate-100 dark:bg-[#16243A] px-2 py-0.5 rounded flex items-center gap-1">
                          <TrendingUp className="h-2.5 w-2.5 text-[#0A84E3]" />
                          {ds.downloads.toLocaleString()} downloads
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-[#DCE8F5] dark:border-[#243650]">
                    <button
                      onClick={() => handleOpenPreview(ds)}
                      className="flex-1 py-1.5 px-2 bg-[#F8FBFF] dark:bg-[#16243A] hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] text-[#14213D] dark:text-white hover:text-[#0756B8] dark:hover:text-[#3BA0FF] text-xs font-bold rounded-xl border border-[#DCE8F5] dark:border-[#243650] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview Dataset</span>
                    </button>
                    
                    <button
                      onClick={() => handleUseDataset(ds)}
                      className="py-1.5 px-3 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                      title="Load into Code Lab as 'df'"
                    >
                      <span>Use Dataset</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. DATASET PREVIEW MODAL */}
      {/* ======================================================== */}
      {previewDataset && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111C2E] w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between bg-[#F8FBFF] dark:bg-[#16243A]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-[#0A84E3]" />
                  <h2 className="font-extrabold text-base text-[#14213D] dark:text-white">
                    {previewDataset.name}
                  </h2>
                  <span className="px-2 py-0.5 rounded-md bg-[#0A84E3]/10 text-[#0756B8] dark:text-[#3BA0FF] text-[10px] font-mono font-bold">
                    {previewDataset.format}
                  </span>
                </div>
                <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
                  {previewDataset.category} • Source: {previewDataset.source}
                </p>
              </div>

              <button
                onClick={() => setPreviewDataset(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#102A46] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4">
              
              {/* Description Box */}
              <div className="p-3.5 bg-blue-50/50 dark:bg-[#102A46]/40 rounded-2xl border border-blue-100 dark:border-[#243650] text-xs text-[#14213D] dark:text-slate-200 leading-relaxed">
                {previewDataset.description}
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-center">
                  <span className="text-[10px] font-mono uppercase text-[#526B8A] dark:text-[#A8B7CC] block">
                    Rows
                  </span>
                  <span className="text-base font-extrabold text-[#14213D] dark:text-white font-mono">
                    {previewDataset.rows ? previewDataset.rows.toLocaleString() : "Dynamic"}
                  </span>
                </div>

                <div className="p-3 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-center">
                  <span className="text-[10px] font-mono uppercase text-[#526B8A] dark:text-[#A8B7CC] block">
                    Columns
                  </span>
                  <span className="text-base font-extrabold text-[#14213D] dark:text-white font-mono">
                    {previewDataset.cols ? previewDataset.cols : previewDataset.columnsList?.length || "Dynamic"}
                  </span>
                </div>

                <div className="p-3 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-center">
                  <span className="text-[10px] font-mono uppercase text-[#526B8A] dark:text-[#A8B7CC] block">
                    Format
                  </span>
                  <span className="text-base font-extrabold text-[#0756B8] dark:text-[#3BA0FF] font-mono">
                    {previewDataset.format}
                  </span>
                </div>

                <div className="p-3 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-center">
                  <span className="text-[10px] font-mono uppercase text-[#526B8A] dark:text-[#A8B7CC] block">
                    Suitability
                  </span>
                  <span className="text-base font-extrabold text-[#14213D] dark:text-white">
                    {previewDataset.difficulty || "General"}
                  </span>
                </div>
              </div>

              {/* Column Schema Details */}
              {previewDataset.columnsList && previewDataset.columnsList.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-[#14213D] dark:text-white uppercase font-mono">
                    Detected Schema & Column Types
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {previewDataset.columnsList.map((col, idx) => (
                      <div key={idx} className="px-2.5 py-1 bg-[#F8FBFF] dark:bg-[#16243A] rounded-xl border border-[#DCE8F5] dark:border-[#243650] text-[11px] font-mono flex items-center gap-1.5">
                        <span className="font-bold text-[#14213D] dark:text-white">{col.name}</span>
                        <span className="text-[9px] text-[#0A84E3]">({col.type})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preview Table Container */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#14213D] dark:text-white uppercase font-mono flex items-center gap-1.5">
                    <Table2 className="h-3.5 w-3.5 text-[#0A84E3]" />
                    <span>First Rows Sample</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Will be mounted in Python runtime as <b className="text-[#0A84E3]">df</b>
                  </span>
                </div>

                {previewDataLoading ? (
                  <div className="h-40 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] flex items-center justify-center text-xs text-[#0A84E3] gap-2 font-bold animate-pulse">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Fetching live dataset sample from Hugging Face...</span>
                  </div>
                ) : previewDataError ? (
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-800/40 text-xs text-amber-800 dark:text-amber-300">
                    {previewDataError}
                  </div>
                ) : previewDataset.previewRows && previewDataset.previewRows.length > 0 ? (
                  <div className="border border-[#DCE8F5] dark:border-[#243650] rounded-2xl overflow-hidden overflow-x-auto max-h-56">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F8FBFF] dark:bg-[#16243A] text-[#14213D] dark:text-white font-bold border-b border-[#DCE8F5] dark:border-[#243650]">
                        <tr>
                          {Object.keys(previewDataset.previewRows[0]).filter(k => k !== "_id").map((colName) => (
                            <th key={colName} className="p-2.5 font-mono text-[11px] whitespace-nowrap">
                              {colName}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8F5] dark:divide-[#243650] font-mono text-[11px] text-[#14213D] dark:text-[#CBD5E1]">
                        {previewDataset.previewRows.map((row, rI) => (
                          <tr key={rI} className="hover:bg-blue-50/40 dark:hover:bg-[#16243A]/40">
                            {Object.entries(row).filter(([k]) => k !== "_id").map(([k, val], cI) => (
                              <td key={cI} className="p-2.5 whitespace-nowrap">
                                {String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-4 bg-[#F8FBFF] dark:bg-[#16243A] rounded-2xl border border-[#DCE8F5] dark:border-[#243650] text-center text-xs text-slate-500">
                    Table preview ready. Click "Use in Code Lab" below to analyze this dataset in Python.
                  </div>
                )}
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#DCE8F5] dark:border-[#243650] flex items-center justify-end gap-3 bg-[#F8FBFF] dark:bg-[#16243A]">
              <button
                onClick={() => setPreviewDataset(null)}
                className="px-4 py-2 bg-white dark:bg-[#111C2E] hover:bg-slate-100 dark:hover:bg-[#102A46] text-[#14213D] dark:text-white text-xs font-bold rounded-xl border border-[#DCE8F5] dark:border-[#243650] transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                onClick={() => handleUseDataset(previewDataset)}
                className="px-5 py-2 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-extrabold rounded-xl shadow-md shadow-[#0A84E3]/20 flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Use in Code Lab</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
