import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

export function UserCardFilter({ users, setFilteredUser }) {
  const handleChange = (e, filteredUser, reason) => {
    if (reason === "clear" || !filteredUser) {
      setFilteredUser(null);
    } else {
      setFilteredUser(filteredUser);
    }
  };

  return (
    <Autocomplete
      options={users}
      getOptionLabel={(user) => user.name}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      sx={{ width: 300 }}
      onChange={handleChange}
      clearOnEscape
      renderInput={(params) => <TextField {...params} label="Search user" />}
    />
  );
}
