import { useEffect, useState } from "react";
import { UserCardFilter } from "./UserCardFilter";
import { UserCardList } from "./UserCardList";

export const UserCard = ({ users }) => {
  const [filteredUser, setFilteredUser] = useState(null);
  useEffect(() => {}, []);

  return (
    <div className="user-card-container">
      <UserCardFilter users={users} setFilteredUser={setFilteredUser} />

      {filteredUser ? (
        <UserCardList users={[filteredUser]} />
      ) : (
        <UserCardList users={users} />
      )}
    </div>
  );
};
