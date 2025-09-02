import { AlbumItem } from "./AlbumItem";

export const AlbumItems = ({ albums }) => {
  return (
    <div className="card-list">
      {albums.map((album) => (
        <AlbumItem album={album} />
      ))}
    </div>
  );
};
