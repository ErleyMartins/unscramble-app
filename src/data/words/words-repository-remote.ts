import { Word, WordsRepository } from "./types";

export class WordsRepositoryRemote implements WordsRepository {
  async getAll(): Promise<Word[]> {
    const response = await fetch(
      "https://financial-control-66e14-default-rtdb.firebaseio.com/words.json"
    );

    const [_, ...words] = await response.json();

    return words;
  }
}
