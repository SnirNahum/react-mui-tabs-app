import { Button, Stack, Box } from "@mui/material";

const TABS = [
  { key: "users", label: "Users" },
  { key: "posts", label: "Posts" },
  { key: "albums", label: "Albums" },
];

export function ContentTabs({ activeTab, setActiveTab }) {
  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  return (
    <Box sx={{ padding: 2, display: "flex", justifyContent: "center" }}>
      <Stack direction="row" spacing={2} justifyContent="center">
        {TABS.map(({ key, label }) => (
          <Button
            key={key}
            variant={activeTab === key ? "contained" : "outlined"}
            onClick={() => handleTabChange(key)}
          >
            {label}
          </Button>
        ))}
      </Stack>
    </Box>
  );
}
