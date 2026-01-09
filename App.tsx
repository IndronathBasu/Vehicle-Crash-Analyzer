
import React, { useState, useRef, useCallback } from 'react';
import { Camera, Upload, Shield, Info, RefreshCcw, Loader2, Zap, AlertTriangle } from 'lucide-react';
import { analyzeVehicleCrash } from './services/geminiService';
import { AnalysisState } from './types';
import ReportDisplay from './components/ReportDisplay';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    report: null,
    loading: false,
    error: null,
    imagePreview: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, imagePreview: reader.result as string, report: null, error: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!state.imagePreview) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const report = await analyzeVehicleCrash(state.imagePreview);
      setState(prev => ({ ...prev, report, loading: false }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, error: "Analysis failed. Please ensure the image shows vehicle damage clearly.", loading: false }));
    }
  };

  const reset = () => {
    setState({
      report: null,
      loading: false,
      error: null,
      imagePreview: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-blue-200 shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">AUTO<span className="text-blue-600">INSPECT</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={reset}
              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              title="Reset Analysis"
            >
              <RefreshCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Initial View / Upload */}
        {!state.report && !state.loading && (
          <div className="max-w-2xl mx-auto mt-12 text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">
                Advanced AI Vehicle <br />
                <span className="text-blue-600">Forensic Analysis</span>
              </h2>
              <p className="text-lg text-slate-500">
                Upload or capture an image of vehicle damage to generate a comprehensive structural and environmental report in seconds.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center gap-6">
              {!state.imagePreview ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-video border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-slate-50 transition-all group"
                >
                  <div className="bg-blue-50 p-4 rounded-full group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-700">Click to upload or drag & drop</p>
                    <p className="text-sm text-slate-400">High-resolution JPEG or PNG recommended</p>
                  </div>
                </div>
              ) : (
                <div className="relative w-full">
                  <img 
                    src={state.imagePreview} 
                    alt="Preview" 
                    className="w-full aspect-video object-cover rounded-2xl border border-slate-200"
                  />
                  <button 
                    onClick={() => setState(prev => ({ ...prev, imagePreview: null }))}
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-md text-slate-600 hover:text-red-600 transition-colors"
                  >
                    <RefreshCcw className="w-4 h-4" />
                  </button>
                </div>
              )}

              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageSelect} 
                accept="image/*" 
                className="hidden" 
              />

              <button 
                disabled={!state.imagePreview}
                onClick={startAnalysis}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                  state.imagePreview 
                    ? 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700 active:scale-95' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Zap className="w-5 h-5" /> Analyze Vehicle Impact
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { icon: Shield, title: "Forensic Accuracy", desc: "Trained on thousands of vehicle collision scenarios." },
                { icon: Info, title: "Impact Localization", desc: "Detects precise impact points across 6 zones." },
                { icon: Zap, title: "Instant Estimates", desc: "Get immediate preliminary repair cost ranges." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4">
                  <item.icon className="w-6 h-6 text-blue-500 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {state.loading && (
          <div className="max-w-md mx-auto mt-24 text-center space-y-8 animate-pulse">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse"></div>
              <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto relative" />
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-800">Processing Damage Sensors...</h2>
              <div className="space-y-2 max-w-xs mx-auto">
                <p className="text-slate-500 text-sm">Identifying vehicle structural zones</p>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-2/3 animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm h-12"></div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm h-12"></div>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {state.error && (
          <div className="max-w-md mx-auto mt-12 bg-red-50 border border-red-100 p-6 rounded-3xl text-center space-y-4">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-red-900">Analysis Interrupted</h3>
            <p className="text-red-700">{state.error}</p>
            <button 
              onClick={reset}
              className="px-6 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Report View */}
        {state.report && state.imagePreview && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-1">Generated Report</p>
                <h2 className="text-3xl font-black text-slate-900">Impact Analysis Summary</h2>
              </div>
              <button 
                onClick={reset}
                className="px-6 py-2.5 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-all flex items-center gap-2"
              >
                <RefreshCcw className="w-4 h-4" /> New Inspection
              </button>
            </div>
            
            <ReportDisplay report={state.report} image={state.imagePreview} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50 grayscale">
            <Shield className="w-5 h-5" />
            <span className="font-bold text-slate-800">SECURE INSPECTION HUB</span>
          </div>
          <p className="text-slate-400 text-xs">
            © 2024 AutoInspect AI. Disclaimer: This tool provides preliminary estimates only and should be followed by a manual physical inspection by a certified mechanic or adjuster.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
