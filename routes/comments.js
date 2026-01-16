const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// GET /api/comments - Get all comments
router.get('/', (req, res) => {
  try {
    const comments = Comment.all().map(comment => ({
      id: comment.id,
      content: comment.content,
      userId: comment.userId,
      postId: comment.postId,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
      user: comment.user() ? {
        id: comment.user().id,
        username: comment.user().username
      } : null,
      post: comment.post() ? {
        id: comment.post().id,
        title: comment.post().title
      } : null
    }));

    res.json({
      data: comments,
      count: comments.length
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch comments',
      message: error.message
    });
  }
});

// GET /api/comments/:id - Get comment by ID
router.get('/:id', (req, res) => {
  try {
    const comment = Comment.find(req.params.id);

    if (!comment) {
      return res.status(404).json({
        error: 'Comment not found'
      });
    }

    res.json({
      data: {
        id: comment.id,
        content: comment.content,
        userId: comment.userId,
        postId: comment.postId,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
        user: comment.user() ? {
          id: comment.user().id,
          username: comment.user().username,
          email: comment.user().email
        } : null,
        post: comment.post() ? {
          id: comment.post().id,
          title: comment.post().title,
          content: comment.post().content
        } : null
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch comment',
      message: error.message
    });
  }
});

// POST /api/comments - Create a new comment
router.post('/', (req, res) => {
  try {
    const comment = new Comment(req.body);
    comment.save();

    res.status(201).json({
      data: {
        id: comment.id,
        content: comment.content,
        userId: comment.userId,
        postId: comment.postId,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
        user: comment.user() ? {
          id: comment.user().id,
          username: comment.user().username
        } : null,
        post: comment.post() ? {
          id: comment.post().id,
          title: comment.post().title
        } : null
      },
      message: 'Comment created successfully'
    });
  } catch (error) {
    res.status(400).json({
      error: 'Failed to create comment',
      message: error.message
    });
  }
});

// PUT /api/comments/:id - Update comment
router.put('/:id', (req, res) => {
  try {
    const comment = Comment.find(req.params.id);

    if (!comment) {
      return res.status(404).json({
        error: 'Comment not found'
      });
    }

    const updatedComment = new Comment({
      ...comment,
      ...req.body,
      id: comment.id,
      createdAt: comment.createdAt
    });
    updatedComment.save();

    res.json({
      data: {
        id: updatedComment.id,
        content: updatedComment.content,
        userId: updatedComment.userId,
        postId: updatedComment.postId,
        createdAt: updatedComment.createdAt,
        updatedAt: updatedComment.updatedAt,
        user: updatedComment.user() ? {
          id: updatedComment.user().id,
          username: updatedComment.user().username
        } : null,
        post: updatedComment.post() ? {
          id: updatedComment.post().id,
          title: updatedComment.post().title
        } : null
      },
      message: 'Comment updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      error: 'Failed to update comment',
      message: error.message
    });
  }
});

// DELETE /api/comments/:id - Delete comment
router.delete('/:id', (req, res) => {
  try {
    const comment = Comment.find(req.params.id);

    if (!comment) {
      return res.status(404).json({
        error: 'Comment not found'
      });
    }

    comment.destroy();

    res.json({
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete comment',
      message: error.message
    });
  }
});

module.exports = router;