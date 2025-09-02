import { useEffect, useState } from "react";
import { UserCardFilter } from "./UserCardFilter";
import { UserCardList } from "./UserCardList";

export const UserCard = ({ users }) => {
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name?.toLowerCase().includes(userInput.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [userInput, users]);

  return (
    <div className="card-container">
      <UserCardFilter setUserInput={setUserInput} />
      <UserCardList users={filteredUsers} />
    </div>
  );
};
