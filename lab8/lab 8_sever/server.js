const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// 1. Upload a post
app.post("/posts", (req, res) => {
  const post = {
    id: nextPostId++,
    ...req.body,
    comments: []
  };
  posts.push(post);
  res.status(201).json(post);
});

// 2. Read all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// 3. Read a SINGLE post (needed by getPostDetails in api.js)
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  res.json(post);
});

// 4. Edit a post
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  Object.assign(post, req.body);
  res.json(post);
});

// 5. Delete a post
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Post not found" });

  posts.splice(index, 1);
  res.json({ message: "Post deleted" });
});

// 6. Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comment = {
    id: nextCommentId++,
    ...req.body
  };
  post.comments.push(comment);
  res.status(201).json(comment);
});

// 7. Read a post's comments
app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  res.json(post.comments);
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});