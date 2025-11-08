import { WordsRepository } from "@/data/words/types";
import { ChangeEventHandler, FormEventHandler } from "react";

export type GameViewProps = {
  wordCount: number;
  wordsTotal: number;
  scrumbledWord: string;
  isGuessWrong: boolean;
  userGuess: string;
  score: number;
  onSkipWord: () => void;
  onSubmit: FormEventHandler;
  updateUserGuess: ChangeEventHandler;
};

export type GameViewModelProps = {
  wordsRepository: WordsRepository;
};

export type GameViewModelState = {
  currentScrumbledWord: string;
  currentWordCount: number;
  isGuessedWordWrong: boolean;
  score: number;
};

export type GameViewModelReturn = {
  state: GameViewModelState;
  userGuess: string;
  updateUserGuess: ChangeEventHandler;
  checkUserGuess: FormEventHandler;
  resetGame: () => void;
};
