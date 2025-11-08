import type { WordsRepository } from "@/data/words/types";
import type { UsersRepository } from "@/data/users/types";

import { providersLocal } from "./providers-local";
import { providersRemote } from "./providers-remote";

export interface AppDependencies {
  wordsRepository: WordsRepository;
  usersRepository: UsersRepository;
}

export class Dependencies {
  static providers: AppDependencies =
    process.env.APP_ENV === "production" ? providersRemote : providersLocal;
}
