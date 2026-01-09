
import React, { useState, useEffect, useRef } from 'react';
import { Detection } from '../types';

interface AnnotatedImageProps {
  src: string;
  detections: Detection[];
}

const AnnotatedImage: React.FC<AnnotatedImageProps> = ({ src, detections }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight, clientWidth, clientHeight } = e.currentTarget;
    setDimensions({ width: clientWidth, height: clientHeight });
  };

  // Re-calculate dimensions on window resize
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.target === containerRef.current) {
          const img = containerRef.current?.querySelector('img');
          if (img) {
            setDimensions({ width: img.clientWidth, height: img.clientHeight });
          }
        }
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner group">
      <img 
        src={src} 
        alt="Analyzed vehicle damage" 
        className="w-full h-auto block"
        onLoad={handleImageLoad}
      />
      
      {/* Detection Boxes */}
      <div className="absolute inset-0 pointer-events-none">
        {detections.map((det, index) => {
          const [ymin, xmin, ymax, xmax] = det.box_2d;
          // Coordinates are 0-1000 normalized
          const top = (ymin / 1000) * dimensions.height;
          const left = (xmin / 1000) * dimensions.width;
          const height = ((ymax - ymin) / 1000) * dimensions.height;
          const width = ((xmax - xmin) / 1000) * dimensions.width;

          return (
            <div 
              key={index}
              className="absolute border-2 border-red-500 bg-red-500/10 transition-opacity duration-300 group-hover:opacity-100 opacity-80"
              style={{
                top: `${top}px`,
                left: `${left}px`,
                width: `${width}px`,
                height: `${height}px`,
              }}
            >
              <span className="absolute -top-6 left-0 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 whitespace-nowrap shadow-sm">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                {det.label}
              </span>
            </div>
          );
        })}
      </div>
      
      {detections.length > 0 && (
        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-bold text-white tracking-wider flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          {detections.length} DAMAGE SENSORS ACTIVE
        </div>
      )}
    </div>
  );
};

export default AnnotatedImage;
