export default function Post({ post }) {
  return (
    <>
      <br />
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <strong>Autor ID: {post.userId}</strong>
    </>
  );
}
