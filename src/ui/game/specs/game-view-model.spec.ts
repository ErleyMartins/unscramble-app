import { WordsRepositoryLocal } from "@/data/words/words-repository-local";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useGameViewModel } from "../game-view-model";

const wordsRepository = new WordsRepositoryLocal();

describe("Game view model", () => {
  it("should fetch all words", async () => {
    const getAll = jest.fn().mockResolvedValue([]);
    renderHook(() =>
      useGameViewModel({
        wordsRepository: {
          getAll,
        },
      })
    );

    await waitFor(() => expect(getAll).toHaveBeenCalled());
  });

  it("should call with initial state", async () => {
    const { result } = renderHook(() => useGameViewModel({ wordsRepository }));

    await waitFor(() =>
      expect(result.current.state).toEqual({
        currentScrumbledWord: "",
        currentWordCount: 1,
        isGuessedWordWrong: false,
        score: 0,
      })
    );
  });

  it("should update user guess", async () => {
    const { result } = renderHook(() => useGameViewModel({ wordsRepository }));
    const expectedUserGuess = "JOJO";

    act(() =>
      result.current.updateUserGuess({
        ...expect.anything(),
        target: { value: expectedUserGuess },
      })
    );

    await waitFor(() =>
      expect(result.current.userGuess).toEqual(expectedUserGuess)
    );
  });

  it("should update user guess", async () => {
    const { result } = renderHook(() => useGameViewModel({ wordsRepository }));
    const expectedUserGuess = "JOJO";

    act(() =>
      result.current.updateUserGuess({
        ...expect.anything(),
        target: { value: expectedUserGuess },
      })
    );

    await waitFor(() =>
      expect(result.current.userGuess).toEqual(expectedUserGuess)
    );
  });

  it("should checkUserGuess change isGuessedWordWrong to false when is wrong word", async () => {
    const { result } = renderHook(() => useGameViewModel({ wordsRepository }));

    act(() =>
      result.current.checkUserGuess({
        ...expect.anything(),
        preventDefault: jest.fn(),
      })
    );

    await waitFor(() =>
      expect(result.current.state.isGuessedWordWrong).toBeTruthy()
    );
  });

  it("should checkUserGuess prevent submit event", async () => {
    const { result } = renderHook(() => useGameViewModel({ wordsRepository }));
    const preventDefault = jest.fn();

    act(() =>
      result.current.checkUserGuess({
        ...expect.anything(),
        preventDefault,
      })
    );

    await waitFor(() => expect(preventDefault).toHaveBeenCalled());
  });

  it("should chekUserGuess update score when is valid user guess", async () => {
    const getAll = jest.fn().mockResolvedValue([
      { id: 1, word: "JOJO" },
      { id: 2, word: "ONEPIECE" },
    ]);
    const preventDefault = jest.fn();
    const { result } = renderHook(() =>
      useGameViewModel({ wordsRepository: { getAll } })
    );

    await waitFor(() => {});
    const value =
      result.current.state.currentScrumbledWord.length === 4
        ? "JOJO"
        : "ONEPIECE";

    act(() =>
      result.current.updateUserGuess({
        ...expect.anything(),
        target: { value },
      })
    );

    act(() =>
      result.current.checkUserGuess({
        ...expect.anything(),
        preventDefault,
      })
    );

    expect(result.current.state.score).toBe(20);
  });
});
