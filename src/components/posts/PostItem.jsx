export const PostItem = ({ post }) => {
  return (
    <div className="card">
      <h3 className="name">{post.title}</h3>
      <p className="info">{post.body}</p>
    </div>
  );
};
