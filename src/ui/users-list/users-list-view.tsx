import type { ReactElement } from "react";
import type { UsersListViewProps } from "./types";
import Link from "next/link";

export function UsersListView({ users }: UsersListViewProps): ReactElement {
  return (
    <ul className="list bg-base-100 rounded-box shadow-md w-96">
      <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
        Maiores jogadores
      </li>

      {users.map((item) => (
        <li key={item.id} className="list-row">
          <div className="text-4xl font-thin opacity-30 tabular-nums">
            {String(item.id).padStart(2, "0")}
          </div>
          <div>
            <div>{item.fullName}</div>
            <div className="text-xs uppercase font-semibold opacity-60">
              Score: {item.score}
            </div>
          </div>

          <Link href={`/users/${item.id}`}>
            <button className="btn btn-square btn-ghost">Ver perfil</button>
          </Link>
        </li>
      ))}
    </ul>
  );
}
