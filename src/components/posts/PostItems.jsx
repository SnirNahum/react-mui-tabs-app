import { PostItem } from "./PostItem";

export const PostItems = ({ posts }) => {
  return (
    <div className="card-list">
      {posts.map((post) => (
        <PostItem post={post} />
      ))}
    </div>
  );
};
