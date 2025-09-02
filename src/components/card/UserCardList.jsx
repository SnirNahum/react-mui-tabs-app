import { _ID_, _PHONE_, _USERNAME_, USER_NOT_FOUND } from "../utils/savedWords";

export const UserCardList = ({ users }) => {
  return (
    <div className="card-list">
      {users.length < 1 ? (
        <p>{USER_NOT_FOUND}</p>
      ) : (
        users.map((user) => (
          <div className="card" key={user.id}>
            <h3 className="name">{user.name}</h3>
            <ul className="info">
              <li>
                <span>{_ID_} </span>
                {user.id}
              </li>
              <li>
                <span>{_USERNAME_} </span>
                {user.email}
              </li>
              <li>
                <span>{_PHONE_} </span>
                {user.phone}
              </li>
              <li>
                <span>{_USERNAME_} </span>
                {user.username}
              </li>
            </ul>
          </div>
        ))
      )}
    </div>
  );
};
