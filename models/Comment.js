const { v4: uuidv4 } = require('uuid');

class Comment {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.content = data.content;
    this.userId = data.userId;
    this.postId = data.postId;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Validation
  static validate(data) {
    const errors = [];

    if (!data.content || typeof data.content !== 'string' || data.content.trim().length < 1) {
      errors.push('Content cannot be empty');
    }

    if (!data.userId) {
      errors.push('User ID is required');
    } else {
      // Check if user exists
      const User = require('./User');
      const user = User.find(data.userId);
      if (!user) {
        errors.push('User not found');
      }
    }

    if (!data.postId) {
      errors.push('Post ID is required');
    } else {
      // Check if post exists
      const Post = require('./Post');
      const post = Post.find(data.postId);
      if (!post) {
        errors.push('Post not found');
      }
    }

    return errors;
  }

  // Relationships
  user() {
    const User = require('./User');
    return User.find(this.userId);
  }

  post() {
    const Post = require('./Post');
    return Post.find(this.postId);
  }

  // CRUD operations
  static all() {
    return comments;
  }

  static find(id) {
    return comments.find(comment => comment.id === id);
  }

  static findByPostId(postId) {
    return comments.filter(comment => comment.postId === postId);
  }

  static findByUserId(userId) {
    return comments.filter(comment => comment.userId === userId);
  }

  save() {
    const errors = Comment.validate(this);
    if (errors.length > 0) {
      throw new Error(errors.join(', '));
    }

    const index = comments.findIndex(comment => comment.id === this.id);
    if (index >= 0) {
      comments[index] = { ...this, updatedAt: new Date() };
    } else {
      comments.push(this);
    }
    return this;
  }

  destroy() {
    const index = comments.findIndex(comment => comment.id === this.id);
    if (index >= 0) {
      comments.splice(index, 1);
      return true;
    }
    return false;
  }
}

// In-memory storage
let comments = [];

module.exports = Comment;