import { Card, CardActionArea, CardContent, Typography } from "@mui/material";

export const PostItem = ({ post }) => {
  return (
    <CardActionArea>
      <Card sx={{ width: 400, height: 200 }}>
        <CardContent>
          <Typography gutterBottom variant="h5" align="center" >
            {post.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" align="left">
            {post.body}
          </Typography>
        </CardContent>
      </Card>
    </CardActionArea>
  );
};
