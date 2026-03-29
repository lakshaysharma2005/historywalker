export interface QuizQuestion {
  question: string;
  answer: string; // expected answer or "open-ended"
}

export interface Topic {
  id: string;
  topic: string;
  era: string;
  description: string;
  world_prompt: string;
  image_search_queries: string[];
  learning_points: string[];
  discovery_guide: string[];
  quiz: QuizQuestion[];

  // Image scraping state
  reference_images: string[];
  selected_image?: string;
  media_asset_id?: string;

  // World Labs state
  status: 'pending' | 'scraping' | 'uploading' | 'generating' | 'ready' | 'error';
  error_message?: string;
  operation_id?: string;
  world_id?: string;
  thumbnail_url?: string;
  marble_url?: string;

  // Student progress
  visited: boolean;
  completed_objectives: number[];
  quiz_answers?: string[];
  quiz_score?: number;
}

export interface AppState {
  topics: Topic[];
  currentTopicId: string | null;
  processingStatus: 'idle' | 'parsing' | 'scraping' | 'generating' | 'done';
}

export type AppAction =
  | { type: 'SET_TOPICS'; topics: Topic[] }
  | { type: 'SET_PROCESSING_STATUS'; status: AppState['processingStatus'] }
  | { type: 'UPDATE_TOPIC'; topicId: string; updates: Partial<Topic> }
  | { type: 'SET_CURRENT_TOPIC'; topicId: string | null }
  | { type: 'MARK_VISITED'; topicId: string }
  | { type: 'TOGGLE_OBJECTIVE'; topicId: string; index: number }
  | { type: 'SET_QUIZ_RESULT'; topicId: string; answers: string[]; score: number }
  | { type: 'LOAD_STATE'; state: AppState }
  | { type: 'RESET' };
