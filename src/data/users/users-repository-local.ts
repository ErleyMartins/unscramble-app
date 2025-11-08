import type { User, UsersRepository } from "./types";

const USERS: User[] = [
  {
    id: 1,
    fullName: "Gyro Zeppeli",
    score: 200,
  },
  {
    id: 2,
    fullName: "Jolyne Cujoh",
    score: 50,
  },
];

export class UsersRepositoryLocal implements UsersRepository {
  async getAll(): Promise<User[]> {
    return USERS;
  }

  async getOne(id: number): Promise<User | null> {
    const user = USERS.find((item) => item.id === id);
    return user ?? null;
  }
}
