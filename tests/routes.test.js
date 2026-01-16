const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

describe('API Routes', () => {
  beforeEach(() => {
    // Clear all data before each test
    User.all().length = 0;
    Post.all().length = 0;
    Comment.all().length = 0;
  });

  describe('Users API', () => {
    test('GET /api/users should return empty array initially', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body.data).toEqual([]);
      expect(response.body.count).toBe(0);
    });

    test('POST /api/users should create a user', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(201);

      expect(response.body.data.username).toBe('testuser');
      expect(response.body.data.email).toBe('test@example.com');
      expect(response.body.data.id).toBeDefined();
      expect(response.body.message).toBe('User created successfully');
    });

    test('POST /api/users should validate input', async () => {
      const invalidUserData = {
        username: 'ab',
        email: 'invalid-email'
      };

      const response = await request(app)
        .post('/api/users')
        .send(invalidUserData)
        .expect(400);

      expect(response.body.error).toBe('Failed to create user');
      expect(response.body.message).toContain('Username must be at least 3 characters long');
      expect(response.body.message).toContain('Valid email is required');
    });

    test('GET /api/users/:id should return user by id', async () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const response = await request(app)
        .get(`/api/users/${user.id}`)
        .expect(200);

      expect(response.body.data.username).toBe('testuser');
      expect(response.body.data.email).toBe('test@example.com');
    });

    test('GET /api/users/:id should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/non-existent-id')
        .expect(404);

      expect(response.body.error).toBe('User not found');
    });

    test('PUT /api/users/:id should update user', async () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const updateData = {
        username: 'updateduser',
        email: 'updated@example.com'
      };

      const response = await request(app)
        .put(`/api/users/${user.id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.data.username).toBe('updateduser');
      expect(response.body.data.email).toBe('updated@example.com');
      expect(response.body.message).toBe('User updated successfully');
    });

    test('DELETE /api/users/:id should delete user', async () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const response = await request(app)
        .delete(`/api/users/${user.id}`)
        .expect(200);

      expect(response.body.message).toBe('User deleted successfully');

      // Verify user is deleted
      const getResponse = await request(app)
        .get(`/api/users/${user.id}`)
        .expect(404);
    });
  });

  describe('Posts API', () => {
    let user;

    beforeEach(async () => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();
    });

    test('GET /api/posts should return empty array initially', async () => {
      const response = await request(app)
        .get('/api/posts')
        .expect(200);

      expect(response.body.data).toEqual([]);
      expect(response.body.count).toBe(0);
    });

    test('POST /api/posts should create a post', async () => {
      const postData = {
        title: 'Test Post',
        content: 'This is a test post content that is long enough.',
        userId: user.id
      };

      const response = await request(app)
        .post('/api/posts')
        .send(postData)
        .expect(201);

      expect(response.body.data.title).toBe('Test Post');
      expect(response.body.data.content).toBe('This is a test post content that is long enough.');
      expect(response.body.data.userId).toBe(user.id);
      expect(response.body.data.user.username).toBe('testuser');
      expect(response.body.message).toBe('Post created successfully');
    });

    test('POST /api/posts should validate input', async () => {
      const invalidPostData = {
        title: 'Hi',
        content: 'Short',
        userId: 'non-existent-user'
      };

      const response = await request(app)
        .post('/api/posts')
        .send(invalidPostData)
        .expect(400);

      expect(response.body.error).toBe('Failed to create post');
    });

    test('GET /api/posts/:id should return post with relationships', async () => {
      const post = new Post({
        title: 'Test Post',
        content: 'Test content',
        userId: user.id
      });
      post.save();

      const comment = new Comment({
        content: 'Test comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const response = await request(app)
        .get(`/api/posts/${post.id}`)
        .expect(200);

      expect(response.body.data.title).toBe('Test Post');
      expect(response.body.data.user.username).toBe('testuser');
      expect(response.body.data.comments).toHaveLength(1);
      expect(response.body.data.comments[0].content).toBe('Test comment');
      expect(response.body.data.commentsCount).toBe(1);
    });
  });

  describe('Comments API', () => {
    let user, post;

    beforeEach(async () => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      post = new Post({
        title: 'Test Post',
        content: 'Test content',
        userId: user.id
      });
      post.save();
    });

    test('POST /api/comments should create a comment', async () => {
      const commentData = {
        content: 'This is a test comment',
        userId: user.id,
        postId: post.id
      };

      const response = await request(app)
        .post('/api/comments')
        .send(commentData)
        .expect(201);

      expect(response.body.data.content).toBe('This is a test comment');
      expect(response.body.data.userId).toBe(user.id);
      expect(response.body.data.postId).toBe(post.id);
      expect(response.body.data.user.username).toBe('testuser');
      expect(response.body.data.post.title).toBe('Test Post');
      expect(response.body.message).toBe('Comment created successfully');
    });

    test('POST /api/comments should validate input', async () => {
      const invalidCommentData = {
        content: '',
        userId: 'non-existent-user',
        postId: 'non-existent-post'
      };

      const response = await request(app)
        .post('/api/comments')
        .send(invalidCommentData)
        .expect(400);

      expect(response.body.error).toBe('Failed to create comment');
    });
  });
});