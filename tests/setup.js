// Jest setup file to handle global teardown
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

beforeEach(() => {
  // Clear all in-memory storage before each test
  if (User.all && Array.isArray(User.all())) {
    User.all().length = 0;
  }
  if (Post.all && Array.isArray(Post.all())) {
    Post.all().length = 0;
  }
  if (Comment.all && Array.isArray(Comment.all())) {
    Comment.all().length = 0;
  }
});

afterAll(() => {
  // Clean up after all tests
  jest.clearAllTimers();
});