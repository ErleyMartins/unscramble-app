import { WordsRepositoryLocal } from "@/data/words/words-repository-local";
import { UsersRepositoryLocal } from "@/data/users/users-repository-local";

import { AppDependencies } from "./dependencies";

export const providersLocal: AppDependencies = {
  wordsRepository: new WordsRepositoryLocal(),
  usersRepository: new UsersRepositoryLocal(),
};
