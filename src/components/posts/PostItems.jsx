import { Grid } from "@mui/material";
import { PostItem } from "./PostItem";

export const PostItems = ({ posts }) => {
  return (
    <Grid container spacing={3} justifyContent="center" sx={{ px: 3 }}>
      {posts.map((post) => (
        <Grid key={post.id}>
          <PostItem post={post} />
        </Grid>
      ))}
    </Grid>
  );
};
