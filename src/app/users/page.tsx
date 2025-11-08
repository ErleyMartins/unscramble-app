"use server";
import { Dependencies } from "@/configurations/dependencies";
import { UsersListView } from "@/ui/users-list/users-list-view";
import type { ReactElement } from "react";

export default async function UsersPage(): Promise<ReactElement> {
  const { usersRepository } = Dependencies.providers;
  const users = await usersRepository.getAll();

  return (
    <div className="flex flex-col h-screen w-full justify-center items-center">
      <UsersListView users={users} />
    </div>
  );
}
