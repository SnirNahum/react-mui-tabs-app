import { Loader } from "../Loader";
import { UserCard } from "./UserCard";

export function UserCardSection({ users }) {
  if (!users) return <Loader />;
  return (
    <div className="page-content">
      <UserCard users={users} />
    </div>
  );
}
