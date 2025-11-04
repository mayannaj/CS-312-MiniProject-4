import { useEffect, useState } from "react";
import BlogPostForm from "./BlogPostForm";
import PostList from "./PostList";
import EditPostForm from "./EditPostForm";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // loading posts
  useEffect(() => {
    // fetch all blog posts from backend
    fetch("http://localhost:8000/blogs")
      .then((res) => res.json())
      .then(setPosts)
      .catch((err) => console.error("Error:", err));
  }, []);

  // create new post
  const handleCreatePost = (data) => {
    // send POST request to backend and update post array
    fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((newPost) => setPosts([newPost, ...posts]))
      .catch((err) => console.error("Create error:", err));
  };

  // deleting posts
  const handleDelete = (id) => {
    // only deletes post by ID
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      alert("You must be signed in to delete posts.");
      return;
    }

    fetch(`http://localhost:8000/blogs/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author: currentUser.user_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        // handle server error, let user know
        if (data.error) alert(data.error);

        // otherwise remove the post
        else setPosts(posts.filter((p) => p.id !== id));
      })
      .catch((err) => console.error("Error deleting post:", err));
  };

  // edit button
  // set selected post as the one to be edited
  const handleEdit = (post) => setEditingPost(post);

  // update existing post
  const handleUpdate = (updated) => {
    // replace old post contents with updated post
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
    setEditingPost(null);
  };

  // cancel editing
  // reset editing post to null
  const handleCancel = () => setEditingPost(null);

  // render blog form
  return (
    <div className="blog-container">
      <h1>Blog Posts</h1>

      {/* shows either editing form or create post form  */}
      {editingPost ? (
        <EditPostForm
          post={editingPost}
          onUpdate={handleUpdate}
          onCancel={handleCancel}
        />
      ) : (
        <BlogPostForm onCreate={handleCreatePost} />
      )}

      {/* display posts array */}
      <PostList posts={posts} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
