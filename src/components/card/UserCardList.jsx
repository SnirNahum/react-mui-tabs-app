import {
  Card,
  CardContent,
  Typography,
  Grid,
  CardActionArea,
  CardMedia,
} from "@mui/material";
import { albumImageUrl, userImageUrl } from "../utils/utils";

export const UserCardList = ({ users }) => {
  return (
    <Grid container spacing={2} justifyContent="center">
      {users.map((user) => (
        <Grid key={user.id}>
          <CardActionArea>
            <Card sx={{ width: 300, height: 200 }}>
              <CardContent>
                <CardMedia
                  component="img"
                  height="140"
                  image={userImageUrl(user.id)}
                  sx={{
                    objectFit: "contain",
                  }}
                />
                <Typography gutterBottom variant="h6" align="center">
                  {user.name}
                </Typography>
              </CardContent>
            </Card>
          </CardActionArea>
        </Grid>
      ))}
    </Grid>
  );
};
