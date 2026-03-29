'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { AppState, AppAction, Topic } from '@/types';

const initialState: AppState = {
  topics: [],
  currentTopicId: null,
  processingStatus: 'idle',
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_TOPICS':
      return { ...state, topics: action.topics };
    case 'SET_PROCESSING_STATUS':
      return { ...state, processingStatus: action.status };
    case 'UPDATE_TOPIC':
      return {
        ...state,
        topics: state.topics.map(t =>
          t.id === action.topicId ? { ...t, ...action.updates } : t
        ),
      };
    case 'SET_CURRENT_TOPIC':
      return { ...state, currentTopicId: action.topicId };
    case 'MARK_VISITED':
      return {
        ...state,
        topics: state.topics.map(t =>
          t.id === action.topicId ? { ...t, visited: true } : t
        ),
      };
    case 'TOGGLE_OBJECTIVE': {
      const topic = state.topics.find(t => t.id === action.topicId);
      if (!topic) return state;
      const current = topic.completed_objectives || [];
      const next = current.includes(action.index)
        ? current.filter(i => i !== action.index)
        : [...current, action.index];
      return {
        ...state,
        topics: state.topics.map(t =>
          t.id === action.topicId ? { ...t, completed_objectives: next } : t
        ),
      };
    }
    case 'SET_QUIZ_RESULT':
      return {
        ...state,
        topics: state.topics.map(t =>
          t.id === action.topicId
            ? { ...t, quiz_answers: action.answers, quiz_score: action.score }
            : t
        ),
      };
    case 'LOAD_STATE':
      return action.state;
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  currentTopic: Topic | null;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'historywalker-state';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: AppState = JSON.parse(saved);
        if (parsed.topics && parsed.topics.length > 0) {
          dispatch({ type: 'LOAD_STATE', state: parsed });
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const currentTopic = state.topics.find(t => t.id === state.currentTopicId) ?? null;

  return (
    <AppContext.Provider value={{ state, dispatch, currentTopic }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}

export function useHasSession() {
  const { state } = useAppState();
  return state.topics.length > 0 && state.processingStatus !== 'idle';
}

export function useClearSession() {
  const { dispatch } = useAppState();
  return useCallback(() => {
    dispatch({ type: 'RESET' });
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }, [dispatch]);
}
