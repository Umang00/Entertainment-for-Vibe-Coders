
import React from 'react';

export enum View {
  HOME = 'HOME',
  TRIVIA = 'TRIVIA',
  WHACK_A_BUG = 'WHACK_A_BUG',
  ROAST = 'ROAST',
  STARTUP = 'STARTUP',
  ZEN = 'ZEN',
  VOID = 'VOID',
  ABOUT = 'ABOUT'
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
  language: string;
  code: string;
}

export interface NavItem {
  id: View;
  label: string;
  icon: React.ReactNode;
  description: string;
}
