const { v4: uuidv4 } = require('uuid');

class Post {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.title = data.title;
    this.content = data.content;
    this.userId = data.userId;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Validation
  static validate(data) {
    const errors = [];

    if (!data.title || typeof data.title !== 'string' || data.title.trim().length < 5) {
      errors.push('Title must be at least 5 characters long');
    }

    if (!data.content || typeof data.content !== 'string' || data.content.trim().length < 10) {
      errors.push('Content must be at least 10 characters long');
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

    return errors;
  }

  // Relationships
  user() {
    const User = require('./User');
    return User.find(this.userId);
  }

  comments() {
    const Comment = require('./Comment');
    return Comment.all().filter(comment => comment.postId === this.id);
  }

  // CRUD operations
  static all() {
    return posts;
  }

  static find(id) {
    return posts.find(post => post.id === id);
  }

  static findByUserId(userId) {
    return posts.filter(post => post.userId === userId);
  }

  save() {
    const errors = Post.validate(this);
    if (errors.length > 0) {
      throw new Error(errors.join(', '));
    }

    const index = posts.findIndex(post => post.id === this.id);
    if (index >= 0) {
      posts[index] = { ...this, updatedAt: new Date() };
    } else {
      posts.push(this);
    }
    return this;
  }

  destroy() {
    const index = posts.findIndex(post => post.id === this.id);
    if (index >= 0) {
      posts.splice(index, 1);
      return true;
    }
    return false;
  }
}

// In-memory storage
let posts = [];

module.exports = Post;