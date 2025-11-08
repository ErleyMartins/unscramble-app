"use client";
import type { ReactElement } from "react";
import type { GameViewProps } from "./types";

export function GameView({
  wordCount,
  wordsTotal,
  scrumbledWord,
  isGuessWrong,
  userGuess,
  score,
  onSkipWord,
  onSubmit,
  updateUserGuess,
}: GameViewProps): ReactElement {
  return (
    <form
      data-testid="gameview"
      className="flex flex-col card p-8 bg-base-200 shadow-sm"
      onSubmit={onSubmit}
    >
      <header className="card-title flex">
        <h1 className="text-3xl font-poppins mr-auto">Decifra!</h1>
        <div className="bg-blue-500/20 rounded-lg px-4 py-2">
          Score: {score}
        </div>
        <div className="bg-blue-500 rounded-lg px-4 py-2">
          {wordCount}/{wordsTotal}
        </div>
      </header>
      <main className="flex flex-col card-body">
        <h2 className="font-poppins text-4xl mb-1">{scrumbledWord}</h2>
        <h6 className="font-roboto mb-4">
          As letras estão embaralhadas… você consegue achar a palavra certa?
        </h6>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Digite a palavra correta</legend>
          <input
            type="text"
            className={`input w-full ${isGuessWrong ? "input-error" : ""}`}
            placeholder="Ex: organize as letras e descubra a palavra"
            onChange={updateUserGuess}
            value={userGuess}
          />
          <p className="label text-red-600">
            {isGuessWrong ? "Ops! Essa não é a palavra certa." : null}
          </p>
        </fieldset>
      </main>
      <footer className="flex gap-4 card-body">
        <button className="btn btn-primary" type="submit" onClick={onSubmit}>
          Responder
        </button>
        <button
          className="btn btn-soft btn-primary"
          type="button"
          onClick={onSkipWord}
        >
          Pular
        </button>
      </footer>
    </form>
  );
}
