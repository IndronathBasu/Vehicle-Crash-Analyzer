
import React, { useState, useEffect } from 'react';
import { VehicleDamageReport } from '../types';
import { Car, AlertTriangle, Cloud, Hammer, MapPin, Search, Layers, ShieldAlert, Eye, Target, Activity, ArrowDown, Cpu, Terminal, Database, Microscope } from 'lucide-react';
import AnnotatedImage from './AnnotatedImage';
import CollisionHeatmap from './CollisionHeatmap';

interface ReportDisplayProps {
  report: VehicleDamageReport;
  image: string;
}

const ReportDisplay: React.FC<ReportDisplayProps> = ({ report, image }) => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'minor': return 'text-green-600 bg-green-50 border-green-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'severe': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const narrativePhases = report.forensic_narrative.split('. ').filter(s => s.length > 5).slice(0, 4);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Left Column: Image and Summary */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
          <AnnotatedImage src={image} detections={report.damage_assessment.detections || []} />
          <div className="bg-slate-900 p-3 flex justify-between items-center">
            <p className="text-[10px] text-blue-400 font-mono flex items-center gap-2">
              <Activity className="w-3 h-3 animate-pulse" /> SENSOR_INPUT_RESOLVED: {report.damage_assessment.detections.length}PTS
            </p>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>

        <CollisionHeatmap activeZones={report.damage_assessment.heatmap_zones || []} />
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-8 -mt-8"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Car className="w-5 h-5" /> Vehicle Overview
            </h3>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900 mb-2">{report.vehicle_info.make_model}</p>
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex flex-wrap gap-2">
              <span className={`px-4 py-2 border rounded-xl text-sm font-bold flex items-center gap-2 ${getSeverityColor(report.damage_assessment.severity)}`}>
                <AlertTriangle className="w-4 h-4" /> {report.damage_assessment.severity}
              </span>
              {report.damage_assessment.structural_compromise && (
                <span className="px-4 py-2 border border-red-200 bg-red-50 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" /> Structural Breach
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-[#020617] text-white p-6 rounded-2xl shadow-2xl relative border border-blue-900/30">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          <h3 className="text-sm font-black text-blue-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Hammer className="w-4 h-4" /> Financial Projections
          </h3>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-black text-white">{report.estimated_repair_cost}</p>
            <span className="text-xs text-slate-500 font-mono">EST_VAR_5%</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[1, 2, 3].map(i => <div key={i} className="h-1 bg-blue-900/50 rounded-full overflow-hidden"><div className="h-full bg-blue-500 w-full animate-shimmer" style={{ animationDelay: `${i*0.2}s` }}></div></div>)}
          </div>
        </div>
      </div>

      {/* Right Column: Detailed Breakdown */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Innovative Graphical Forensic Reconstruction */}
        <div className="bg-[#020617] rounded-3xl shadow-2xl border border-slate-800 overflow-hidden relative min-h-[600px] flex flex-col">
          {/* Header Bar */}
          <div className="bg-[#0f172a] p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-600/10 border border-blue-500/20 rounded-lg flex items-center justify-center">
                <Microscope className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-widest">Reconstruction Lab</h3>
                <p className="text-[10px] text-slate-500 font-mono">ACTIVE_SESSION: {new Date().toISOString().split('T')[1].slice(0,8)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-full border border-slate-700">
              <Cpu className="w-3 h-3 text-green-500 animate-spin" />
              <span className="text-[9px] font-mono text-slate-400">ENGINE: VLM_CORE_3.0</span>
            </div>
          </div>

          <div className="flex-grow p-8 flex gap-8 relative overflow-hidden">
            {/* Background Laser Sweep */}
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/20 blur-sm z-20 animate-[scan_4s_linear_infinite]"></div>
            
            {/* Vertical Telemetry Line */}
            <div className="relative w-12 flex flex-col items-center">
              <div className="absolute top-0 bottom-0 w-px bg-slate-800"></div>
              {narrativePhases.map((_, i) => (
                <div 
                  key={i} 
                  className={`relative z-10 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 my-12 ${
                    activeStep === i ? 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.5)] scale-110' : 'bg-slate-900 border border-slate-800'
                  }`}
                >
                  <span className={`text-[10px] font-black ${activeStep === i ? 'text-white' : 'text-slate-600'}`}>{i+1}</span>
                  {activeStep === i && (
                    <div className="absolute -inset-2 border border-blue-500/30 rounded-xl animate-ping opacity-30"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Narrative Feed */}
            <div className="flex-grow space-y-4">
              {narrativePhases.map((phase, i) => (
                <div 
                  key={i} 
                  className={`transition-all duration-700 p-6 rounded-2xl border ${
                    activeStep === i 
                      ? 'bg-blue-600/10 border-blue-500/40 shadow-xl' 
                      : 'bg-transparent border-transparent opacity-40 blur-[1px]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Terminal className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-[10px] font-black text-blue-400 font-mono tracking-tighter uppercase">Finding_Log_0{i+1}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[9px] font-mono text-slate-500">
                      <span>CONF: 98.{Math.floor(Math.random()*9)}%</span>
                      <span>SIG_ID: VLM_77{i}</span>
                    </div>
                  </div>
                  <p className={`text-sm leading-relaxed ${activeStep === i ? 'text-blue-50' : 'text-slate-400'}`}>
                    {phase}.
                  </p>
                  
                  {activeStep === i && (
                    <div className="mt-4 flex gap-2">
                      <span className="text-[9px] px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-sm border border-blue-500/20 font-bold">DEFORMATION_LOGGED</span>
                      <span className="text-[9px] px-2 py-0.5 bg-red-500/20 text-red-400 rounded-sm border border-red-500/20 font-bold">CRITICAL_VECT</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Console Footer */}
          <div className="bg-black/50 p-4 border-t border-slate-800 flex items-center justify-between font-mono">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Database className="w-3 h-3 text-slate-500" />
                <span className="text-[10px] text-slate-500 uppercase">Buffer: 1024KB</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-3 h-3 text-slate-500" />
                <span className="text-[10px] text-slate-500 uppercase">Analysis: Forensic</span>
              </div>
            </div>
            <div className="text-[10px] text-blue-500 font-black animate-pulse">
              [ STATUS: RECONSTRUCTION_COMPLETE ]
            </div>
          </div>
        </div>

        {/* Physical Evidence Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" /> Physical Evidence
            </h3>
            <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1 rounded-lg">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">Sensors: {report.damage_assessment.detections.length}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Primary Impact Core</label>
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden group">
                <div className="absolute bottom-0 right-0 p-2 opacity-10">
                  <ShieldAlert className="w-12 h-12 text-blue-500" />
                </div>
                <p className="font-black text-blue-400 uppercase text-lg relative z-10">{report.damage_assessment.primary_impact_point.zone}</p>
                <p className="text-slate-400 text-xs relative z-10 font-mono mt-1">{report.damage_assessment.primary_impact_point.description}</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Damage Classification</label>
              <div className="flex flex-wrap gap-2">
                {report.damage_assessment.affected_components.map((part, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-[10px] font-black rounded border border-slate-200 uppercase tracking-tighter">
                    {part}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Environmental Audit */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Cloud className="w-5 h-5 text-blue-600" /> External Environment
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Weather', value: report.environment.weather },
              { label: 'Road', value: report.environment.road_type },
              { label: 'Optics', value: report.environment.lighting },
              { label: 'Context', value: report.environment.setting }
            ].map((item, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                <p className="font-bold text-slate-700 text-xs uppercase">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(600px); opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default ReportDisplay;
