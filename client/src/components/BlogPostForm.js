import { useState } from "react";

export default function BlogPostForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // if user is not signed up, do not create post
    if (!currentUser) {
      alert("You must be signed in to create a post.");
      return;
    }

    // create new post object with form data and the current user ID
    const newPost = {
      title,
      content,
      author: currentUser.user_id,
    };

    // sent post to backend
    onCreate(newPost);

    // clear form fields after submitting
    setTitle("");
    setContent("");
  };

  // render blog post form
  return (
    <form onSubmit={handleSubmit} className="new-post-box">
  <input
    type="text"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    required
  />

  <div className="inline-row">
    <textarea
      placeholder="What's happening today?"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      required
    ></textarea>

    <input
      type="text"
      value={currentUser ? currentUser.user_id : ""}
      placeholder="Author"
      readOnly
    />
  </div>

  <button type="submit">Create Post</button>
</form>
  );
}
