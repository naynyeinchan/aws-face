// Type definitions for Face Liveness application

export interface FaceLivenessAnalysis {
  SessionId: string;
  Status: string;
  Confidence: number;
  ReferenceImage: {
    Bytes: string;
  };
}

export interface FaceLivenessProps {
  faceLivenessAnalysis: (analysis: FaceLivenessAnalysis) => void;
}

export interface ReferenceImageProps {
  faceLivenessAnalysis: FaceLivenessAnalysis;
  tryagain: () => void;
}

