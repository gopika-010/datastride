import React, { useState, useMemo } from 'react';
import { 
  FileSpreadsheet, 
  Search, 
  Filter, 
  Sparkles, 
  Upload, 
  Check, 
  BookOpen, 
  ArrowRight, 
  Database, 
  Layers, 
  X,
  Zap,
  Info,
  BarChart3,
  CheckCircle2
} from 'lucide-react';
import { Dataset } from '../types';

interface DatasetLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  datasets: Dataset[];
  selectedDatasetId: string;
  onSelectDataset: (datasetId: string) => void;
  onUploadClick: () => void;
  activeModuleFilter?: string;
}

const MODULE_CATEGORIES = [
  "All",
  "Python Basics",
  "NumPy",
  "Pandas",
  "Data Cleaning",
  "Statistics",
  "Data Visualization",
  "Machine Learning Basics",
  "SQL",
  "Data Analysis"
];

const DIFFICULTY_LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

export default function DatasetLibraryModal({
  isOpen,
  onClose,
  datasets,
  selectedDatasetId,
  onSelectDataset,
  onUploadClick,
  activeModuleFilter
}: DatasetLibraryModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>(activeModuleFilter || 'All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [tabType, setTabType] = useState<'preloaded' | 'user'>('preloaded');

  if (!isOpen) return null;

  const userDatasets = datasets.filter(d => !d.isPreloaded && d.userId !== "system");
  const preloadedDatasets = datasets.filter(d => d.isPreloaded || d.userId === "system");

  const filteredPreloaded = preloadedDatasets.filter(ds => {
    // Module filter
    if (selectedModule !== 'All') {
      if (selectedModule === 'Python Basics') {
        // Python Basics works with any dataset
      } else {
        const matchesPrimary = ds.module?.toLowerCase() === selectedModule.toLowerCase();
        const matchesLessons = ds.recommendedLessons?.some(l => l.toLowerCase().includes(selectedModule.toLowerCase()));
        if (!matchesPrimary && !matchesLessons) {
          return false;
        }
      }
    }
    // Difficulty filter
    if (selectedDifficulty !== 'All' && ds.difficulty?.toLowerCase() !== selectedDifficulty.toLowerCase()) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = ds.name.toLowerCase().includes(q);
      const matchDesc = ds.description?.toLowerCase().includes(q);
      const matchModule = ds.module?.toLowerCase().includes(q);
      const matchLessons = ds.recommendedLessons?.some(l => l.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchModule && !matchLessons) return false;
    }
    return true;
  });

  const filteredUser = userDatasets.filter(ds => {
    if (searchQuery.trim()) {
      return ds.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const getDifficultyBadge = (diff?: string) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Intermediate':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Advanced':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getModuleBadge = (mod?: string) => {
    switch (mod) {
      case 'NumPy':
        return 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Pandas':
        return 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Data Cleaning':
        return 'bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800';
      case 'Statistics':
        return 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
      case 'Data Visualization':
        return 'bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800';
      case 'Machine Learning Basics':
        return 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800';
      case 'SQL':
        return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default:
        return 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/30 border border-blue-400/30 rounded-xl text-blue-400">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                <span>Dataset Library</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded-full uppercase font-mono tracking-wider">
                  {preloadedDatasets.length}+ Datasets
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Practice data analysis, cleaning, and statistics with preloaded or custom datasets.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Top Control Bar: Tabs & Upload Action */}
        <div className="px-6 py-3 bg-slate-50 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          {/* Tabs */}
          <div className="flex items-center gap-1.5 bg-gray-200/70 p-1 rounded-xl">
            <button
              onClick={() => setTabType('preloaded')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                tabType === 'preloaded'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Preloaded ({preloadedDatasets.length})</span>
            </button>

            <button
              onClick={() => setTabType('user')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                tabType === 'user'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Upload className="h-3.5 w-3.5 text-indigo-600" />
              <span>My Uploads ({userDatasets.length})</span>
            </button>
          </div>

          {/* Action Button: Upload Custom Dataset */}
          <button
            onClick={() => {
              onClose();
              onUploadClick();
            }}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload Dataset</span>
          </button>
        </div>

        {/* Search & Compact Dropdown Filters */}
        {tabType === 'preloaded' && (
          <div className="px-6 py-3 bg-white border-b border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search datasets by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Compact Dropdown Filters */}
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                className="px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-medium focus:bg-white focus:border-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="All">All Categories</option>
                {MODULE_CATEGORIES.filter(m => m !== "All").map(mod => (
                  <option key={mod} value={mod}>{mod}</option>
                ))}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-medium focus:bg-white focus:border-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="All">All Difficulties</option>
                {DIFFICULTY_LEVELS.filter(d => d !== "All").map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Dataset Grid List */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-50/50">
          {tabType === 'preloaded' ? (
            filteredPreloaded.length === 0 ? (
              <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-2xl p-8">
                <FileSpreadsheet className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-gray-800">No matching preloaded datasets found</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
                  Try adjusting your search query, difficulty level, or module filter to discover available datasets.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedModule('All');
                    setSelectedDifficulty('All');
                  }}
                  className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPreloaded.map(ds => {
                  const isSelected = ds.id === selectedDatasetId;
                  const lineCount = ds.rowsCount || (ds.csvText ? ds.csvText.split('\n').length - 1 : 0);
                  const colCount = ds.colsCount || (ds.csvText ? ds.csvText.split('\n')[0].split(',').length : 0);
                  const sizeKb = ds.sizeBytes ? Math.round(ds.sizeBytes / 1024) : (ds.csvText ? Math.round(ds.csvText.length / 1024) : 1);

                  return (
                    <div
                      key={ds.id}
                      className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between p-5 hover:shadow-md relative group ${
                        isSelected 
                          ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-blue-500/10' 
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {/* Top Badges */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getModuleBadge(ds.module)}`}>
                            {ds.module || "General Data"}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyBadge(ds.difficulty)}`}>
                            {ds.difficulty || "Beginner"}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                          <span>{ds.name}</span>
                          {isSelected && (
                            <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                          )}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                          {ds.description || "Structured practice dataset for python analysis and visualization."}
                        </p>

                        {/* Dimensions & Size Metadata */}
                        <div className="mt-3 py-2 px-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-[11px] text-gray-600 font-mono">
                          <div className="flex items-center gap-1.5">
                            <BarChart3 className="h-3.5 w-3.5 text-blue-500" />
                            <span>{lineCount} Rows × {colCount} Cols</span>
                          </div>
                          <span className="text-gray-400">~{sizeKb} KB</span>
                        </div>

                        {/* Recommended Lessons */}
                        {ds.recommendedLessons && ds.recommendedLessons.length > 0 && (
                          <div className="mt-3">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 block mb-1">Recommended Lessons</span>
                            <div className="flex flex-wrap gap-1">
                              {ds.recommendedLessons.map((lesson, idx) => (
                                <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                                  {lesson}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom Load Button */}
                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => {
                            onSelectDataset(ds.id);
                            onClose();
                          }}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Active Dataset (Click to reload)</span>
                            </>
                          ) : (
                            <>
                              <Zap className="h-3.5 w-3.5" />
                              <span>Load Preloaded Dataset</span>
                              <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* User Uploads Tab */
            filteredUser.length === 0 ? (
              <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-2xl p-8 max-w-lg mx-auto">
                <Upload className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-gray-800">No custom datasets uploaded yet</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Upload your own CSV or Excel (.xlsx) file to run Python analysis, plot custom charts, and get step-by-step AI Mentor insights.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onUploadClick();
                  }}
                  className="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-2 mx-auto"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload Dataset Now</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredUser.map(ds => {
                  const isSelected = ds.id === selectedDatasetId;
                  const lineCount = ds.csvText ? ds.csvText.split('\n').length - 1 : 0;
                  const colCount = ds.csvText ? ds.csvText.split('\n')[0].split(',').length : 0;
                  const sizeKb = Math.round((ds.sizeBytes || ds.csvText.length) / 1024);

                  return (
                    <div
                      key={ds.id}
                      className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between p-5 hover:shadow-md ${
                        isSelected 
                          ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-indigo-500/10' 
                          : 'border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border bg-indigo-50 text-indigo-700 border-indigo-200">
                            Custom Upload
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {new Date(ds.uploadedAt).toLocaleDateString()}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-gray-900 flex items-center justify-between">
                          <span>{ds.name}</span>
                          {isSelected && <CheckCircle2 className="h-4 w-4 text-indigo-600" />}
                        </h3>

                        <div className="mt-3 py-2 px-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-[11px] text-gray-600 font-mono">
                          <div className="flex items-center gap-1.5">
                            <BarChart3 className="h-3.5 w-3.5 text-indigo-500" />
                            <span>{lineCount} Rows × {colCount} Cols</span>
                          </div>
                          <span className="text-gray-400">{sizeKb} KB</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => {
                            onSelectDataset(ds.id);
                            onClose();
                          }}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Active Custom Dataset</span>
                            </>
                          ) : (
                            <>
                              <Zap className="h-3.5 w-3.5" />
                              <span>Load Uploaded Dataset</span>
                              <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span>AI Mentor automatically profiles every dataset upon selection</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
