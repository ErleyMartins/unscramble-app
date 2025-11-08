import type { User, UsersRepository } from "./types";

export class UsersRepositoryRemote implements UsersRepository {
  async getAll(): Promise<User[]> {
    const response = await fetch(
      "https://financial-control-66e14-default-rtdb.firebaseio.com/users.json"
    );

    const users = await response.json();
    return users;
  }

  async getOne(id: number): Promise<User | null> {
    const response = await fetch(
      `https://financial-control-66e14-default-rtdb.firebaseio.com/users/${
        id - 1
      }.json`
    );

    const user = await response.json();
    return user;
  }
}
