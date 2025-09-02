import { Grid } from "@mui/material";
import { AlbumItem } from "./AlbumItem";

export const AlbumItems = ({ albums }) => {
  return (
    <Grid container spacing={3} justifyContent="center" sx={{ px: 3 }}>
      {albums.map((album) => (
        <Grid key={album.id}>
          <AlbumItem album={album} />
        </Grid>
      ))}
    </Grid>
  );
};
