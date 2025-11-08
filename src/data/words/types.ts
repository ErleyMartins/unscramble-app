export type Word = {
  id: number;
  word: string;
};

export interface WordsRepository {
  getAll: () => Promise<Word[]>;
}
