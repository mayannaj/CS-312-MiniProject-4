import express from "express";
import cors from "cors";

const app = express();
const port = 8000;

// setup middleware
app.use(cors());
app.use(express.json());

// initialize array for users and posts
let users = [];
let posts = [];

// signing user up
app.post("/signup", (req, res) => {
  const { user_id, password, name } = req.body;
  if (!user_id || !password || !name)
    return res.status(400).json({ error: "Missing fields" });

  // check if user exists
  const existing = users.find(u => u.user_id === user_id);
  if (existing) return res.status(409).json({ error: "User already exists" });

  // create the new user and store in users array
  const newUser = { user_id, password, name };
  users.push(newUser);
  console.log("Users:", users);
  res.status(201).json({ message: "Sign up successful" });
});

// signing user in
app.post("/signin", (req, res) => {
  const { user_id, password } = req.body;

  // find a match for user
  const user = users.find(u => u.user_id === user_id && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  res.json({ message: "Sign in successful", user });
});

// display posts
app.get("/blogs", (req, res) => {
  res.json(posts);
});

// create a new post
app.post("/blogs", (req, res) => {
  const { title, content, author } = req.body;

  // make sure that all fields are filled
  if (!title || !content || !author)
    return res.status(400).json({ error: "Missing fields" });

  // once post is created, store in posts array
  const newPost = {
    id: Date.now(),
    title,
    content,
    author,
    time: new Date().toLocaleString(),
  };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// editing posts
app.put("/blogs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content, author } = req.body;
  const post = posts.find((p) => p.id === id);

  // check if post exists
  if (!post) return res.status(404).json({ error: "Post not found" });

  // check if the post is by the author
  if (post.author !== author) {
    return res.status(403).json({ error: "Unable to edit post: no permission" });
  }

  // update the post fields (title, content, and time)
  post.title = title;
  post.content = content;
  post.time = new Date().toLocaleString();
  res.json(post);
});

// deleting posts
app.delete("/blogs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { author } = req.body;
  const post = posts.find((p) => p.id === id);

  // check if post exists
  if (!post) return res.status(404).json({ error: "Post not found" });

  // make sure that only the author can delete
  if (post.author !== author) {
    return res
      .status(403)
      .json({ error: "Unable to delete post: no permission" });
  }

  // remove the post from posts array
  posts = posts.filter((p) => p.id !== id);
  res.json({ message: "Post Deleted" });
});

app.listen(port, () => console.log(`Backend running on port ${port}`));