export interface ThumbnailRequest {
  title: string;
  description: string;
  visualStyle: string;
  referenceImage?: File | null;
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
  promptUsed: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}