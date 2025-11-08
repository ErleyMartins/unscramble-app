import { WordsRepositoryRemote } from "@/data/words/words-repository-remote";
import { AppDependencies } from "./dependencies";
import { UsersRepositoryRemote } from "@/data/users/users-repository-remote";

export const providersRemote: AppDependencies = {
  wordsRepository: new WordsRepositoryRemote(),
  usersRepository: new UsersRepositoryRemote(),
};
