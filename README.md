# 🛡️ AutoInspect AI: Forensic Vehicle Analysis

> **Advanced AI-powered forensic tool for analyzing vehicle damage, environmental conditions, and crash impact points using Gemini Vision Language Models.**

![Project Banner Placeholder](https://img.shields.io/badge/AI_Model-Gemini--3--Flash-blue?style=for-the-badge&logo=google-gemini)
![Frontend](https://img.shields.io/badge/Built_With-React_19-61DAFB?style=for-the-badge&logo=react)
![Styling](https://img.shields.io/badge/Design-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## 🚀 Overview

AutoInspect AI is a sophisticated diagnostic platform designed for insurance adjusters, forensic analysts, and automotive professionals. By leveraging the latest in **Vision Language Modeling (VLM)**, it transforms raw imagery into structured forensic reports, identifying structural compromises that might be missed by the human eye.

### 🌟 Key Features

*   **📍 Precision Impact Localization**: A 10-zone technical heatmap that identifies primary and secondary impact areas with dynamic diagnostic pulses.
*   **👁️ Computer Vision Annotation**: Automated 2D bounding box detection that labels specific damage types (dents, scratches, shattered glass, structural bends) directly on the source image.
*   **🌩️ Environmental Audit**: Context-aware analysis of scene conditions including weather, road type, lighting, and potential hazards that may have contributed to the collision.
*   **🏗️ Structural Integrity Check**: AI-driven inference regarding frame damage and material failure analysis.
*   **💰 Heuristic Cost Estimation**: Instant preliminary repair ranges based on damage severity and identified components.

---

## 🛠️ Technical Stack

*   **Engine**: `Gemini-3-flash-preview` via Google GenAI SDK.
*   **Framework**: React 19 (ESM based).
*   **Icons**: Lucide React for high-fidelity technical UI components.
*   **Styling**: Tailwind CSS with a "Glassmorphism" design system.
*   **Graphics**: Custom SVG-based vehicle diagnostic mapping.

---

## 📊 The Diagnostic Heatmap

The centerpiece of the report is our **Collision Heatmap**. 

Unlike standard static diagrams, AutoInspect AI uses a **Centroid-Pulse System**:
1.  **Identification**: The VLM maps damage to one of 10 specific vehicle zones.
2.  **Localization**: The UI calculates the centroid of the affected zone.
3.  **Visualization**: A localized white diagnostic ripple pulses from the point of impact, providing an intuitive visual confirmation of the analysis.

---

## ⚙️ Installation & Setup

### Prerequisites
*   A **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/).

### Environment Configuration
The application expects the API key to be available in the execution environment:

```env
API_KEY=your_gemini_api_key_here
```

### Running Locally
1. Clone the repository.
2. Ensure you are using a modern browser that supports ES6 Modules and Import Maps.
3. Serve the directory using any local web server (e.g., `npx serve .`).

---

## 📋 Analysis Workflow

1.  **Capture**: User uploads a high-resolution image of the vehicle.
2.  **VLM Processing**: The image is sent to Gemini with a forensic-specific prompt and a strict JSON schema.
3.  **Synthesis**: The model performs simultaneous object detection (bounding boxes) and semantic analysis (narrative report).
4.  **Visualization**: The frontend parses the schema to render the annotated image and the interactive heatmap.

---

## ⚖️ Disclaimer

**AutoInspect AI is a preliminary diagnostic tool.** 
The analysis provided is based on visual heuristics and AI inference. It is not a replacement for a physical inspection by a certified mechanic or a professional insurance adjuster. Always prioritize safety and verify structural integrity through official channels.

---

<div align="center">
  <p>Built for the future of Automotive Intelligence.</p>
  <img src="https://img.shields.io/badge/Status-Beta-orange?style=flat-square" />
</div>
