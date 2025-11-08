"use client";

import { Dependencies } from "@/configurations/dependencies";
import { GameView } from "@/ui/game/game-view";
import { useGameViewModel } from "@/ui/game/game-view-model";

export default function Home() {
  const { wordsRepository } = Dependencies.providers;
  const viewModel = useGameViewModel({
    wordsRepository,
  });

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full">
      <GameView
        isGuessWrong={viewModel.state.isGuessedWordWrong}
        onSkipWord={viewModel.resetGame}
        onSubmit={viewModel.checkUserGuess}
        scrumbledWord={viewModel.state.currentScrumbledWord}
        wordCount={viewModel.state.currentWordCount}
        wordsTotal={10}
        userGuess={viewModel.userGuess}
        updateUserGuess={viewModel.updateUserGuess}
        score={viewModel.state.score}
      />
    </div>
  );
}
