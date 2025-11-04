import { useState } from "react";

export default function EditPostForm({ post, onUpdate, onCancel }) {
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // handle form submission for saving edits
  const handleSubmit = (e) => {
    e.preventDefault();

    // if user is not logged in, do not let user edit
    if (!currentUser) {
      alert("You must be signed in to edit posts.");
      return;
    }

    // create updated post object with new data
    const updated = {
      ...post,
      title,
      content,
      author: currentUser.user_id,
    };

    // send PUT request to backend to be able to update the post
    fetch(`http://localhost:8000/blogs/${post.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    })
      .then((res) => res.json())
      .then((data) => {
        // handle error if backend shows error
        if (data.error) {
          alert(data.error);
        } else {
          // post was updated
          onUpdate(data);
        }
      })
      .catch(() => alert("Update failed"));
  };

  // render editing form
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <h3>Edit Post #{post.id}</h3>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      /><br />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      /><br />
      <p>
        <small className="user-status">
            Editing as: {currentUser ? currentUser.user_id : "Not signed in"}
        </small>
      </p>
      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>
        Cancel
      </button>
    </form>
  );
}
