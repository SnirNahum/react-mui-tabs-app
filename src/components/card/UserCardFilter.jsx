export function UserCardFilter({ setUserInput }) {
  function handleInputChange(userInput) {
    setUserInput(userInput.trim().toLowerCase());
  }

  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Search user"
        onChange={(e) => {
          handleInputChange(e.target.value);
        }}
      />
    </div>
  );
}
