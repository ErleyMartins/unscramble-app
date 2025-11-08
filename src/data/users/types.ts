export type User = {
  id: number;
  fullName: string;
  score: number;
};

export interface UsersRepository {
  getAll: () => Promise<User[]>;
  getOne: (id: number) => Promise<User | null>;
}
