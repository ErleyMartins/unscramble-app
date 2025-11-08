"use client";

import {
  ChangeEventHandler,
  FormEventHandler,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  GameViewModelProps,
  GameViewModelState,
  GameViewModelReturn,
} from "./types";
import { Word } from "@/data/words/types";

const initialState: GameViewModelState = {
  currentScrumbledWord: "",
  currentWordCount: 1,
  isGuessedWordWrong: false,
  score: 0,
};

const SCORE_INCREASE = 20;

export function useGameViewModel({
  wordsRepository,
}: GameViewModelProps): GameViewModelReturn {
  const [uiState, setUiState] = useState<GameViewModelState>(initialState);
  const [allWords, setAllWords] = useState<Word[]>([]);
  const [userGuess, setUserGuess] = useState<string>("");
  const usedWordsRef = useRef<Word[]>([]);
  const currentWordRef = useRef<Word | null>(null);

  const shuffleArray = (array: string[]): string[] => {
    let currentIndex = array.length;
    let randomIndex = 0;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }

    return array;
  };

  const shuffleCurrentWord = useCallback((word: string): string => {
    const words = word.split("");
    let shuffledWord = shuffleArray(words).join("");

    while (shuffledWord.toLowerCase() === word.toLowerCase()) {
      shuffledWord = shuffleArray(words).join("");
    }

    return shuffledWord;
  }, []);

  const pickRandomWordAndShuffle = useCallback((): string => {
    const randomIndex = Math.floor(Math.random() * allWords.length);
    currentWordRef.current = allWords.at(randomIndex) ?? null;

    if (!currentWordRef.current) {
      return pickRandomWordAndShuffle();
    } else if (usedWordsRef.current.includes(currentWordRef.current)) {
      return pickRandomWordAndShuffle();
    }

    usedWordsRef.current.push(currentWordRef.current);
    return shuffleCurrentWord(currentWordRef.current.word);
  }, [allWords, shuffleCurrentWord]);

  const resetGame = useCallback((): void => {
    usedWordsRef.current = [];
    setUiState((prevState) => ({
      ...prevState,
      currentScrumbledWord: pickRandomWordAndShuffle(),
    }));
  }, [pickRandomWordAndShuffle]);

  const updateUserGuess: ChangeEventHandler<HTMLInputElement> = (event) => {
    setUserGuess(event.target.value);
  };

  const checkUserGuess: FormEventHandler = (event) => {
    event.preventDefault();
    const guessedWordLower = userGuess.toLowerCase();
    const currentWordLower = currentWordRef.current?.word.toLowerCase();

    if (guessedWordLower === currentWordLower) {
      const updatedScore = uiState.score + SCORE_INCREASE;
      updateGameScore(updatedScore);
    } else {
      setUiState((prevState) => ({ ...prevState, isGuessedWordWrong: true }));
    }

    setUserGuess("");
  };

  const updateGameScore = (updateScore: number): void => {
    setUiState((prevState) => ({
      ...prevState,
      isGuessedWordWrong: false,
      currentScrumbledWord: pickRandomWordAndShuffle(),
      score: updateScore,
      currentWordCount: prevState.currentWordCount + 1,
    }));
  };

  useEffect(
    function fetchAllWords() {
      if (allWords.length === 0) {
        wordsRepository.getAll().then((words) => {
          setAllWords(words);
        });
      }
    },
    [allWords.length, wordsRepository]
  );

  useEffect(
    function initGame() {
      if (allWords.length > 0) {
        resetGame();
      }
    },
    [allWords.length, resetGame]
  );

  return {
    state: uiState,
    userGuess,
    checkUserGuess,
    resetGame,
    updateUserGuess,
  };
}
