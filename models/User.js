const { v4: uuidv4 } = require('uuid');

class User {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.username = data.username;
    this.email = data.email;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Validation
  static validate(data) {
    const errors = [];

    if (!data.username || typeof data.username !== 'string' || data.username.trim().length < 3) {
      errors.push('Username must be at least 3 characters long');
    }

    if (!data.email || !this.isValidEmail(data.email)) {
      errors.push('Valid email is required');
    }

    // Check for unique username and email (in a real app, this would check the database)
    const existingUser = User.all().find(user =>
      user.username === data.username || user.email === data.email
    );
    if (existingUser && existingUser.id !== data.id) {
      errors.push('Username or email already exists');
    }

    return errors;
  }

  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Relationships
  posts() {
    return Post.all().filter(post => post.userId === this.id);
  }

  comments() {
    return Comment.all().filter(comment => comment.userId === this.id);
  }

  // CRUD operations (using in-memory storage for demo)
  static all() {
    return users;
  }

  static find(id) {
    return users.find(user => user.id === id);
  }

  static findByUsername(username) {
    return users.find(user => user.username === username);
  }

  save() {
    const errors = User.validate(this);
    if (errors.length > 0) {
      throw new Error(errors.join(', '));
    }

    const index = users.findIndex(user => user.id === this.id);
    if (index >= 0) {
      users[index] = { ...this, updatedAt: new Date() };
    } else {
      users.push(this);
    }
    return this;
  }

  destroy() {
    const index = users.findIndex(user => user.id === this.id);
    if (index >= 0) {
      users.splice(index, 1);
      return true;
    }
    return false;
  }
}

// In-memory storage (in a real app, this would be a database)
let users = [];

module.exports = User;

// Import related models (circular dependency workaround)
let Post;
let Comment;

setTimeout(() => {
  Post = require('./Post');
  Comment = require('./Comment');
}, 0);