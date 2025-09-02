import { albumImageUrl } from "../utils/utils";

export function AlbumItem({ album }) {
  return (
    <div className="card">
      <img src={albumImageUrl(album.id)} className="img" />
      <h4 className="name">{album.title}</h4>
    </div>
  );
}
