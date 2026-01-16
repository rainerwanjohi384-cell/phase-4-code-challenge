const Post = require('../models/Post');
const User = require('../models/User');

describe('Post Model', () => {
  beforeEach(() => {
    // Clear arrays before each test
    Post.all().length = 0;
    User.all().length = 0;
  });

  describe('Validation', () => {
    test('should validate valid post data', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const postData = {
        title: 'Test Post',
        content: 'This is a test post content that is long enough.',
        userId: user.id
      };

      const errors = Post.validate(postData);
      expect(errors).toHaveLength(0);
    });

    test('should require title with minimum length', () => {
      const postData = {
        title: 'Hi',
        content: 'This is content',
        userId: 'user-id'
      };

      const errors = Post.validate(postData);
      expect(errors).toContain('Title must be at least 5 characters long');
    });

    test('should require content with minimum length', () => {
      const postData = {
        title: 'Test Title',
        content: 'Short',
        userId: 'user-id'
      };

      const errors = Post.validate(postData);
      expect(errors).toContain('Content must be at least 10 characters long');
    });

    test('should require valid user ID', () => {
      const postData = {
        title: 'Test Title',
        content: 'This is valid content',
        userId: 'non-existent-user'
      };

      const errors = Post.validate(postData);
      expect(errors).toContain('User not found');
    });
  });

  describe('CRUD Operations', () => {
    let user;

    beforeEach(() => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();
    });

    test('should create and save a post', () => {
      const post = new Post({
        title: 'Test Post',
        content: 'This is a test post content.',
        userId: user.id
      });

      const savedPost = post.save();
      expect(savedPost.id).toBeDefined();
      expect(savedPost.title).toBe('Test Post');
      expect(savedPost.userId).toBe(user.id);
    });

    test('should find post by id', () => {
      const post = new Post({
        title: 'Test Post',
        content: 'This is a test post content.',
        userId: user.id
      });
      post.save();

      const foundPost = Post.find(post.id);
      expect(foundPost).toBeDefined();
      expect(foundPost.title).toBe('Test Post');
    });

    test('should return all posts', () => {
      const post1 = new Post({
        title: 'Post 1',
        content: 'Content 1 that is long enough for validation',
        userId: user.id
      });
      const post2 = new Post({
        title: 'Post 2',
        content: 'Content 2 that is also long enough for validation',
        userId: user.id
      });
      post1.save();
      post2.save();

      const allPosts = Post.all();
      expect(allPosts).toHaveLength(2);
    });

    test('should find posts by user ID', () => {
      const post1 = new Post({
        title: 'Post 1',
        content: 'Content 1 that is long enough for validation',
        userId: user.id
      });
      const post2 = new Post({
        title: 'Post 2',
        content: 'Content 2 that is also long enough for validation',
        userId: user.id
      });
      post1.save();
      post2.save();

      const userPosts = Post.findByUserId(user.id);
      expect(userPosts).toHaveLength(2);
    });

    test('should update a post', () => {
      const post = new Post({
        title: 'Original Title',
        content: 'Original content',
        userId: user.id
      });
      post.save();

      const updatedPost = new Post({
        ...post,
        title: 'Updated Title'
      });
      updatedPost.save();

      const foundPost = Post.find(post.id);
      expect(foundPost.title).toBe('Updated Title');
    });

    test('should delete a post', () => {
      const post = new Post({
        title: 'Test Post',
        content: 'Test content',
        userId: user.id
      });
      post.save();

      const deleted = post.destroy();
      expect(deleted).toBe(true);

      const foundPost = Post.find(post.id);
      expect(foundPost).toBeUndefined();
    });
  });

  describe('Relationships', () => {
    let user;

    beforeEach(() => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();
    });

    test('should have user relationship', () => {
      const post = new Post({
        title: 'Test Post',
        content: 'Test content',
        userId: user.id
      });
      post.save();

      const postUser = post.user();
      expect(postUser).toBeDefined();
      expect(postUser.username).toBe('testuser');
    });

    test('should have comments relationship', () => {
      const post = new Post({
        title: 'Test Post',
        content: 'Test content',
        userId: user.id
      });
      post.save();

      expect(typeof post.comments).toBe('function');
    });
  });
});