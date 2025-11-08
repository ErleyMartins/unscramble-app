import type { ReactElement } from "react";

export default function UsersLoading(): ReactElement {
  return (
    <div className="flex justify-center items-center h-screen">
      <span className="loading loading-spinner loading-xl"></span>
    </div>
  );
}
