import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";

import { GameView } from "../game-view";
import type { GameViewProps } from "../types";
import "@testing-library/jest-dom";

const mock: GameViewProps = {
  isGuessWrong: false,
  score: 0,
  scrumbledWord: "JOJO",
  wordCount: 1,
  userGuess: "",
  wordsTotal: 10,
  onSubmit: jest.fn(),
  updateUserGuess: jest.fn(),
  onSkipWord: jest.fn(),
};

function setup(props: GameViewProps = mock) {
  return render(<GameView {...props} />);
}

describe("Game View", () => {
  it("should render scrambled word", () => {
    const { queryByText } = setup();

    expect(queryByText(mock.scrumbledWord)).toBeVisible();
  });

  it("should render input", () => {
    const { queryByRole } = setup();

    expect(queryByRole("textbox")).toBeVisible();
  });

  it("when user type input it should call updateUserGuess", async () => {
    const { getByRole } = setup();

    const input = getByRole("textbox");
    await userEvent.type(input, "Gyro Zeppeli");

    expect(mock.updateUserGuess).toHaveBeenCalled();
  });

  it("should submit call onSubmit", async () => {
    const { getByText } = setup();

    const button = getByText(/responder/i);
    await userEvent.click(button);

    expect(mock.onSubmit).toHaveBeenCalled();
  });

  it("should skip call onSkipWord", async () => {
    const { getByText } = setup();

    const button = getByText(/pular/i);
    await userEvent.click(button);

    expect(mock.onSkipWord).toHaveBeenCalled();
  });
});
