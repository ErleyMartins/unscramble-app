import { render, waitFor } from "@testing-library/react";

import HomePage from "./page";

import "@testing-library/jest-dom";

describe("HomePage", () => {
  it("should render page", async () => {
    const { queryByTestId } = render(<HomePage />);

    await waitFor(() => expect(queryByTestId("gameview")).toBeVisible());
  });
});
