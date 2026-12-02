const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const User = require("../models/User");

// Create Post
router.post("/", async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    if (!title || !content || !userId) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const post = await Post.create({
      title,
      content,
      user: userId,
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get All Posts with User Details
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().populate(
      "user",
      "name email"
    );

    res.status(200).json({
      posts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;