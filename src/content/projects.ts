import type { Role } from "./roles";

export type Project = {
  title: string;
  shipped: string;
  blurb: string;
  stack: string[];
  roles: Role[];
  link?: string;
  metric?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Machine Loading Optimizer — Emerson Process Management",
    shipped: "Live in production · 24/7",
    blurb:
      "An autonomous AI scheduling agent (CP-SAT, OR-Tools) running on live Oracle data, planning 1,000+ WIP orders across multi-shift workflows with a real-time Safe / At-Risk / Breach classifier and an LLM-powered explanation layer for non-technical operators. FastAPI + React decision-support interface.",
    stack: ["OR-Tools", "FastAPI", "React", "Oracle DB", "LLM APIs"],
    roles: ["agentic", "aiml", "cloud", "data", "mldl"],
    metric: "1,000+ orders",
  },
  {
    title: "PonPayir Sandhai — Voice-Driven AI Marketplace",
    shipped: "Deployed · multi-cloud",
    blurb:
      "A two-app AI ecosystem with voice-powered listing, automated quality grading, and real-time auction orchestration over WebSockets, with polyglot persistence across AWS, GCP, and Azure.",
    stack: ["Voice UI", "WebSockets", "NLP", "Multi-Cloud", "Microservices"],
    roles: ["agentic", "cloud", "data"],
    metric: "multi-cloud",
  },
  {
    title: "AI-Powered Learning Platform for the Visually Impaired",
    shipped: "Live on AWS",
    blurb:
      "An agentic speech and NLP system orchestrating Whisper STT, NLP, and TTS for adaptive, personalized feedback — delivered through cloud-native microservices and secure REST APIs.",
    stack: ["AWS", "OpenAI Whisper", "Docker", "REST APIs", "NLP"],
    roles: ["agentic", "aiml", "cloud", "data"],
    metric: "in production",
  },
  {
    title: "Sentiment Analysis on Amazon Food Reviews",
    shipped: "Published · IEEE ETIS-2024",
    blurb:
      "Fine-tuned RoBERTa on 500K+ Amazon reviews end to end — preprocessing, training, evaluation, deployment — reaching a 91%+ weighted F1-score. Peer-reviewed and presented at IEEE ETIS-2024.",
    stack: ["RoBERTa", "PyTorch", "Hugging Face", "Scikit-learn"],
    roles: ["aiml", "data", "mldl"],
    metric: "91%+ F1",
    link: "https://ieeexplore.ieee.org/document/10961795",
  },
  {
    title: "Ear-Based Biometric System",
    shipped: "Deployed to edge · Jetson Nano",
    blurb:
      "Real-time ear detection and feature extraction (YOLOv8 + CNN) running on-device on a Jetson Nano — no GPU, under 50ms inference.",
    stack: ["YOLOv8", "CNN", "Jetson Nano", "Edge AI"],
    roles: ["aiml", "mldl"],
    metric: "92.75% acc",
  },
];
