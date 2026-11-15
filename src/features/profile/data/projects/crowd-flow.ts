import type { Project } from "../../types/projects";

// Featured Project 1: CROWD FLOW
export const crowdFlow: Project = {
  id: "crowdflow",
  slug: "crowd-flow",
  image: "/images/projects/crowd-flow.webp",
  title:
    "CROWD FLOW - Crowd Intelligence System · AI-Powered Crowd Flow Analysis & Density Prediction System",
  period: {
    start: "09.2026", // TODO: confirm project dates
  },
  link: "https://github.com/KVVISHRUTHI/CrowdFlow", // TODO: paste your GitHub repo link
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "YOLOv8",
    "ByteTrack",
    "OpenCV",
    "Scikit-learn",
    "Pandas",
    "Joblib",
  ],
  summary: "AI Crowd Flow Analysis & Density Prediction System",
  description: `A computer-vision and machine-learning system that monitors crowds in real time. It counts and tracks every person, measures density, maps how people move, and forecasts future crowd levels, so overcrowding risks are flagged early, before congestion turns dangerous.`,
  isExpanded: true,
  intro:
    "A computer-vision and machine-learning system that monitors crowds in real time. It counts and tracks every person, measures density, maps how people move, and forecasts future crowd levels, so overcrowding risks are flagged early, before congestion turns dangerous.",
  uniqueFeatures: [
    "Real-Time Person Detection: YOLOv8 detects and counts people in live video streams.",
    "Persistent ID Tracking: ByteTrack gives each person a stable ID that follows them across frames.",
    "Crowd Density Analysis: Calculates density for each zone and labels the congestion level as Low, Moderate or High.",
    "Crowd Flow Analysis: Uses tracked paths to show the direction, speed and pattern of movement through the area.",
    "Predictive Crowd Forecasting: An MLP model predicts upcoming crowd counts from past counts, density, motion and time-based features.",
    "Overcrowding Risk Indicators: Highlights congestion hotspots, estimates remaining capacity and raises early warnings.",
    "Live Visualisation & Alerts: Draws bounding boxes, IDs, counts and density levels on the video, with alerts when a threshold is crossed.",
    "Evaluation & Explainability: Reports MAE, RMSE and R2 for the forecasts, and uses feature importance to show which factors drive each prediction.",
  ],
  techStackDetail: [
    {
      label: "Computer Vision",
      items: "YOLOv8 (Ultralytics), ByteTrack, OpenCV",
    },
    { label: "AI/ML", items: "Scikit-learn (MLP Regressor), NumPy, Pandas" },
    {
      label: "Explainability & Reporting",
      items: "Scikit-learn permutation importance, Matplotlib",
    },
    { label: "Model Management", items: "Joblib" },
    { label: "Backend", items: "Python" },
  ],
  scopeNote:
    "The system forecasts crowd counts and gives early warning of congestion to support crowd management. It does not guarantee that stampedes will be predicted or prevented.",
};
