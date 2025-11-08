import { WordsRepositoryLocal } from "../words-repository-local";

const repository = new WordsRepositoryLocal();

describe("WordsRepository", () => {
  it("should get all", async () => {
    const allWords = await repository.getAll();

    expect(allWords.length).toBe(100);
  });
});
