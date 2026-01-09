
export interface CrashPosition {
  zone: 'front' | 'rear' | 'left' | 'right' | 'roof' | 'undercarriage';
  description: string;
}

export interface EnvironmentInfo {
  weather: string;
  road_type: string;
  lighting: string;
  setting: string;
  hazards: string[];
}

export interface Detection {
  label: string;
  box_2d: number[]; // [ymin, xmin, ymax, xmax] normalized to 1000
}

export interface VehicleDamageReport {
  vehicle_info: {
    make_model: string;
    body_type: string;
    color: string;
  };
  damage_assessment: {
    severity: 'Minor' | 'Moderate' | 'Severe' | 'Critical';
    severity_details: string;
    primary_impact_point: CrashPosition;
    affected_components: string[];
    structural_compromise: boolean;
    structural_details: string;
    material_analysis: string;
    detections: Detection[];
    heatmap_zones: string[]; // Added: specific zones to highlight in the car diagram
  };
  environment: EnvironmentInfo;
  forensic_narrative: string;
  estimated_repair_cost: string;
}

export interface AnalysisState {
  report: VehicleDamageReport | null;
  loading: boolean;
  error: string | null;
  imagePreview: string | null;
}
