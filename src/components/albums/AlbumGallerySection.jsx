import { Loader } from "../Loader";
import { AlbumItems } from "./AlbumItems";

export const AlbumGallerySection = ({ albums }) => {
  if (!albums) return <Loader />;
  return (
    <div>
      <AlbumItems albums={albums} />
    </div>
  );
};
