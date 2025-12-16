import React from 'react';

export enum View {
  HOME = 'HOME',
  TRIVIA = 'TRIVIA',
  WHACK_A_BUG = 'WHACK_A_BUG',
  ROAST = 'ROAST',
  STARTUP = 'STARTUP',
  ZEN = 'ZEN'
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface StartupIdea {
  name: string;
  hook: string;
  pitch: string;
  valuation: string;
}

export interface TypingSnippet {
  code: string;
  language: string;
}

export interface NavItem {
  id: View;
  label: string;
  icon: React.ReactNode;
  description: string;
}