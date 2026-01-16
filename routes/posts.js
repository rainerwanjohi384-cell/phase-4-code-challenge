const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// GET /api/posts - Get all posts
router.get('/', (req, res) => {
  try {
    const posts = Post.all().map(post => ({
      id: post.id,
      title: post.title,
      content: post.content,
      userId: post.userId,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      user: post.user() ? {
        id: post.user().id,
        username: post.user().username
      } : null,
      commentsCount: post.comments().length
    }));

    res.json({
      data: posts,
      count: posts.length
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch posts',
      message: error.message
    });
  }
});

// GET /api/posts/:id - Get post by ID
router.get('/:id', (req, res) => {
  try {
    const post = Post.find(req.params.id);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    const comments = post.comments().map(comment => ({
      id: comment.id,
      content: comment.content,
      userId: comment.userId,
      createdAt: comment.createdAt,
      user: comment.user() ? {
        id: comment.user().id,
        username: comment.user().username
      } : null
    }));

    res.json({
      data: {
        id: post.id,
        title: post.title,
        content: post.content,
        userId: post.userId,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
        user: post.user() ? {
          id: post.user().id,
          username: post.user().username,
          email: post.user().email
        } : null,
        comments: comments,
        commentsCount: comments.length
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch post',
      message: error.message
    });
  }
});

// POST /api/posts - Create a new post
router.post('/', (req, res) => {
  try {
    const post = new Post(req.body);
    post.save();

    res.status(201).json({
      data: {
        id: post.id,
        title: post.title,
        content: post.content,
        userId: post.userId,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
        user: post.user() ? {
          id: post.user().id,
          username: post.user().username
        } : null
      },
      message: 'Post created successfully'
    });
  } catch (error) {
    res.status(400).json({
      error: 'Failed to create post',
      message: error.message
    });
  }
});

// PUT /api/posts/:id - Update post
router.put('/:id', (req, res) => {
  try {
    const post = Post.find(req.params.id);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    const updatedPost = new Post({
      ...post,
      ...req.body,
      id: post.id,
      createdAt: post.createdAt
    });
    updatedPost.save();

    res.json({
      data: {
        id: updatedPost.id,
        title: updatedPost.title,
        content: updatedPost.content,
        userId: updatedPost.userId,
        createdAt: updatedPost.createdAt,
        updatedAt: updatedPost.updatedAt,
        user: updatedPost.user() ? {
          id: updatedPost.user().id,
          username: updatedPost.user().username
        } : null
      },
      message: 'Post updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      error: 'Failed to update post',
      message: error.message
    });
  }
});

// DELETE /api/posts/:id - Delete post
router.delete('/:id', (req, res) => {
  try {
    const post = Post.find(req.params.id);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    post.destroy();

    res.json({
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete post',
      message: error.message
    });
  }
});

module.exports = router;