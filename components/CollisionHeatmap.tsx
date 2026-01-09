
import React from 'react';

interface CollisionHeatmapProps {
  activeZones: string[];
}

const CollisionHeatmap: React.FC<CollisionHeatmapProps> = ({ activeZones }) => {
  const isHighlighted = (zone: string) => activeZones.includes(zone);

  const formatZoneName = (zone: string) => {
    return zone.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const zones = [
    { id: 'front', label: 'Front / Hood', cx: 50, cy: 30, path: "M30 15 Q50 10 70 15 L78 45 L22 45 Z" },
    { id: 'left_front', label: 'Front Left', cx: 29, cy: 65, path: "M22 45 L40 45 L40 85 L18 85 L18 60 Z" },
    { id: 'right_front', label: 'Front Right', cx: 71, cy: 65, path: "M60 45 L78 45 L82 60 L82 85 L60 85 Z" },
    { id: 'left_mid', label: 'Mid Left', cx: 29, cy: 105, path: "M18 85 L40 85 L40 125 L18 125 Z" },
    { id: 'right_mid', label: 'Mid Right', cx: 71, cy: 105, path: "M60 85 L82 85 L82 125 L60 125 Z" },
    { id: 'left_rear', label: 'Rear Left', cx: 29, cy: 145, path: "M18 125 L40 125 L40 165 L22 165 L22 140 Z" },
    { id: 'right_rear', label: 'Rear Right', cx: 71, cy: 145, path: "M60 125 L82 125 L82 140 L78 165 L60 165 Z" },
    { id: 'roof', label: 'Roof Panel', cx: 50, cy: 95, path: "M40 55 L60 55 L65 135 L35 135 Z" },
    { id: 'interior', label: 'Interior', cx: 50, cy: 90, path: "M42 65 L58 65 L60 115 L40 115 Z" },
    { id: 'rear', label: 'Rear / Trunk', cx: 50, cy: 180, path: "M22 165 L78 165 L75 190 Q50 195 25 190 Z" },
  ];

  return (
    <div className="bg-[#0f172a] p-6 rounded-2xl shadow-2xl border border-slate-800 text-white w-full overflow-hidden relative">
      <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-[10px] font-black tracking-[0.3em] text-blue-500 uppercase">
            System Diagnostics
          </h3>
          <p className="text-xl font-bold tracking-tight">Collision Heatmap</p>
        </div>
        <div className="flex gap-1">
          <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
          <div className="w-1 h-4 bg-blue-500/50 rounded-full"></div>
          <div className="w-1 h-4 bg-blue-500/20 rounded-full"></div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* SVG Diagram */}
        <div className="relative flex-1 flex justify-center py-4">
          <svg viewBox="0 0 100 210" className="h-[380px] w-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.1)]">
            {/* Base Shadow */}
            <path 
              d="M30 15 Q50 10 70 15 L82 60 L82 140 L78 165 L75 190 Q50 195 25 190 L22 165 L18 140 L18 60 Z" 
              fill="#1e293b" 
              opacity="0.3"
            />
            
            {/* Zone Rendering */}
            {zones.map((zone) => (
              <g key={zone.id} className="transition-all duration-700">
                <path
                  d={zone.path}
                  fill={isHighlighted(zone.id) ? '#ef4444' : '#1e293b'}
                  stroke={isHighlighted(zone.id) ? '#f87171' : '#334155'}
                  strokeWidth={isHighlighted(zone.id) ? '1.5' : '0.75'}
                  className="transition-all duration-500 ease-in-out cursor-help"
                  style={{
                    filter: isHighlighted(zone.id) ? 'drop-shadow(0 0 4px rgba(239, 68, 68, 0.4))' : 'none'
                  }}
                />
                
                {/* Localized Diagnostic Pulse */}
                {isHighlighted(zone.id) && (
                  <circle cx={zone.cx} cy={zone.cy} r="0" fill="white" pointerEvents="none">
                    <animate 
                      attributeName="r" 
                      from="0" 
                      to="25" 
                      dur="1.5s" 
                      repeatCount="indefinite" 
                    />
                    <animate 
                      attributeName="opacity" 
                      from="0.6" 
                      to="0" 
                      dur="1.5s" 
                      repeatCount="indefinite" 
                    />
                  </circle>
                )}
              </g>
            ))}

            {/* Tires (Decorative) */}
            <rect x="12" y="50" width="8" height="25" rx="2" fill="#020617" />
            <rect x="80" y="50" width="8" height="25" rx="2" fill="#020617" />
            <rect x="12" y="135" width="8" height="25" rx="2" fill="#020617" />
            <rect x="80" y="135" width="8" height="25" rx="2" fill="#020617" />

            {/* Lights (Decorative) */}
            <ellipse cx="28" cy="22" rx="4" ry="2" fill={isHighlighted('front') ? '#fee2e2' : '#334155'} opacity="0.6" />
            <ellipse cx="72" cy="22" rx="4" ry="2" fill={isHighlighted('front') ? '#fee2e2' : '#334155'} opacity="0.6" />
          </svg>
        </div>

        {/* Legend / Status Column */}
        <div className="flex-1 w-full space-y-4">
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Impact Breakdown</h4>
            <div className="grid grid-cols-1 gap-2">
              {zones.map((zone) => (
                <div 
                  key={zone.id} 
                  className={`flex items-center justify-between p-2 rounded-lg text-xs border transition-all ${
                    isHighlighted(zone.id) 
                      ? 'bg-red-500/10 border-red-500/30 text-red-200' 
                      : 'bg-transparent border-transparent text-slate-500 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${isHighlighted(zone.id) ? 'bg-red-500 animate-pulse' : 'bg-slate-700'}`}></div>
                    <span className="font-medium">{zone.label}</span>
                  </div>
                  <span className="font-mono text-[9px]">
                    {isHighlighted(zone.id) ? 'CRITICAL' : 'NOMINAL'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <div className="w-3 h-3 bg-blue-500 rounded-sm animate-spin"></div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">Sensor Status</p>
              <p className="text-xs text-blue-200/70">Structural integrity mapping complete</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollisionHeatmap;
