
import { GoogleGenAI, Type } from "@google/genai";
import { VehicleDamageReport } from "../types";

export const analyzeVehicleCrash = async (imageBase64: string): Promise<VehicleDamageReport> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      vehicle_info: {
        type: Type.OBJECT,
        properties: {
          make_model: { type: Type.STRING },
          body_type: { type: Type.STRING },
          color: { type: Type.STRING }
        },
        required: ["make_model", "body_type", "color"]
      },
      damage_assessment: {
        type: Type.OBJECT,
        properties: {
          severity: { 
            type: Type.STRING,
            description: "Must be one of: Minor, Moderate, Severe, Critical."
          },
          severity_details: {
            type: Type.STRING,
            description: "Detailed description of why this severity level was chosen."
          },
          primary_impact_point: {
            type: Type.OBJECT,
            properties: {
              zone: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["zone", "description"]
          },
          affected_components: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          structural_compromise: { type: Type.BOOLEAN },
          structural_details: { type: Type.STRING },
          material_analysis: { type: Type.STRING },
          heatmap_zones: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of zones showing damage. Choose from: front, rear, left_front, left_mid, left_rear, right_front, right_mid, right_rear, roof, interior."
          },
          detections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                box_2d: { 
                  type: Type.ARRAY, 
                  items: { type: Type.NUMBER }
                }
              },
              required: ["label", "box_2d"]
            }
          }
        },
        required: ["severity", "severity_details", "primary_impact_point", "affected_components", "structural_compromise", "structural_details", "material_analysis", "detections", "heatmap_zones"]
      },
      environment: {
        type: Type.OBJECT,
        properties: {
          weather: { type: Type.STRING },
          road_type: { type: Type.STRING },
          lighting: { type: Type.STRING },
          setting: { type: Type.STRING },
          hazards: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["weather", "road_type", "lighting", "setting", "hazards"]
      },
      forensic_narrative: { type: Type.STRING },
      estimated_repair_cost: { type: Type.STRING }
    },
    required: ["vehicle_info", "damage_assessment", "environment", "forensic_narrative", "estimated_repair_cost"]
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageBase64.split(',')[1] || imageBase64
          }
        },
        {
          text: `Conduct a professional forensic analysis of this vehicle crash scene. 
          
          Specific Requirements:
          1. Impact Analysis: Identify the primary impact zone and specific damaged sections for the Collision Heatmap.
          2. Object Detection: Detect all visible areas of damage with 2D bounding boxes.
          3. Heatmap Mapping: Map the observed damage to these specific diagram zones: front, rear, left_front, left_mid, left_rear, right_front, right_mid, right_rear, roof, interior.
          4. Detailed Severity Assessment: Describe severity based on visual evidence.
          5. Environmental Audit: Identify road hazards or weather factors.`
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.1,
      topP: 0.95
    }
  });

  const text = response.text;
  if (!text) throw new Error("No analysis generated");
  
  return JSON.parse(text) as VehicleDamageReport;
};
