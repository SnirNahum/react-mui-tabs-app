import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { albumImageUrl } from "../utils/utils";

export function AlbumItem({ album }) {
  return (
    <Card sx={{ width: 400, height: 200 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={albumImageUrl(album.id)}
          sx={{
            objectFit: "contain",
          }}
        />
        <CardContent>
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            noWrap
            align="center"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {album.title}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
