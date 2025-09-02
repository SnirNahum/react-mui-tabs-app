import { Loader } from "../Loader";
import { PostItems } from "./PostItems";

export const PostFeedSection = ({ posts }) => {
  if (!posts) return <Loader />;
  return (
    <>
      <PostItems posts={posts} />
    </>
  );
};
