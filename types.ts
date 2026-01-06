export interface EbookChapter {
  title: string;
  content: string;
}

export interface EbookData {
  title: string;
  author: string;
  description: string;
  chapters: EbookChapter[];
}

export interface EbookConfig {
  topic: string;
  pageCount: number; // Mapping "pages" to chapters roughly for AI generation context
  tone: 'Professional' | 'Casual' | 'Academic' | 'Creative';
  language: 'Spanish' | 'English';
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  READING = 'READING',
  ERROR = 'ERROR'
}