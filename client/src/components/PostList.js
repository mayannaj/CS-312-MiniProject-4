export default function PostList({ posts, onEdit, onDelete }) {
  // if there are no posts, display message
  if (posts.length === 0) {
    return <p>No posts yet.</p>;
  }

  // render post list
  return (
    <div>
      {posts.map((p) => (
        <div key={p.id} className="post">
          <h2>{p.title}</h2>
          <p>{p.content}</p>
          <small>
            by {p.author} on {p.time}
          </small>

          <div className="post-actions">
            <button onClick={() => onEdit(p)}>Edit</button>
            <button onClick={() => onDelete(p.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
