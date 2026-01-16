const Comment = require('../models/Comment');
const User = require('../models/User');
const Post = require('../models/Post');

describe('Comment Model', () => {
  beforeEach(() => {
    // Clear arrays before each test
    Comment.all().length = 0;
    Post.all().length = 0;
    User.all().length = 0;
  });

  describe('Validation', () => {
    let user, post;

    beforeEach(() => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      post = new Post({
        title: 'Test Post',
        content: 'This is a test post content.',
        userId: user.id
      });
      post.save();
    });

    test('should validate valid comment data', () => {
      const commentData = {
        content: 'This is a valid comment',
        userId: user.id,
        postId: post.id
      };

      const errors = Comment.validate(commentData);
      expect(errors).toHaveLength(0);
    });

    test('should require content', () => {
      const commentData = {
        content: '',
        userId: user.id,
        postId: post.id
      };

      const errors = Comment.validate(commentData);
      expect(errors).toContain('Content cannot be empty');
    });

    test('should require valid user ID', () => {
      const commentData = {
        content: 'Valid content',
        userId: 'non-existent-user',
        postId: post.id
      };

      const errors = Comment.validate(commentData);
      expect(errors).toContain('User not found');
    });

    test('should require valid post ID', () => {
      const commentData = {
        content: 'Valid content',
        userId: user.id,
        postId: 'non-existent-post'
      };

      const errors = Comment.validate(commentData);
      expect(errors).toContain('Post not found');
    });
  });

  describe('CRUD Operations', () => {
    let user, post;

    beforeEach(() => {
      user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      post = new Post({
        title: 'Test Post',
        content: 'This is a test post content.',
        userId: user.id
      });
      post.save();
    });

    test('should create and save a comment', () => {
      const comment = new Comment({
        content: 'This is a test comment',
        userId: user.id,
        postId: post.id
      });

      const savedComment = comment.save();
      expect(savedComment.id).toBeDefined();
      expect(savedComment.content).toBe('This is a test comment');
      expect(savedComment.userId).toBe(user.id);
      expect(savedComment.postId).toBe(post.id);
    });

    test('should find comment by id', () => {
      const comment = new Comment({
        content: 'Test comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const foundComment = Comment.find(comment.id);
      expect(foundComment).toBeDefined();
      expect(foundComment.content).toBe('Test comment');
    });

    test('should return all comments', () => {
      const comment1 = new Comment({
        content: 'Comment 1',
        userId: user.id,
        postId: post.id
      });
      const comment2 = new Comment({
        content: 'Comment 2',
        userId: user.id,
        postId: post.id
      });
      comment1.save();
      comment2.save();

      const allComments = Comment.all();
      expect(allComments).toHaveLength(2);
    });

    test('should find comments by post ID', () => {
      const comment1 = new Comment({
        content: 'Comment 1',
        userId: user.id,
        postId: post.id
      });
      const comment2 = new Comment({
        content: 'Comment 2',
        userId: user.id,
        postId: post.id
      });
      comment1.save();
      comment2.save();

      const postComments = Comment.findByPostId(post.id);
      expect(postComments).toHaveLength(2);
    });

    test('should find comments by user ID', () => {
      const comment1 = new Comment({
        content: 'Comment 1',
        userId: user.id,
        postId: post.id
      });
      const comment2 = new Comment({
        content: 'Comment 2',
        userId: user.id,
        postId: post.id
      });
      comment1.save();
      comment2.save();

      const userComments = Comment.findByUserId(user.id);
      expect(userComments).toHaveLength(2);
    });

    test('should update a comment', () => {
      const comment = new Comment({
        content: 'Original comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const updatedComment = new Comment({
        ...comment,
        content: 'Updated comment'
      });
      updatedComment.save();

      const foundComment = Comment.find(comment.id);
      expect(foundComment.content).toBe('Updated comment');
    });

    test('should delete a comment', () => {
      const comment = new Comment({
        content: 'Test comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const deleted = comment.destroy();
      expect(deleted).toBe(true);

      const foundComment = Comment.find(comment.id);
      expect(foundComment).toBeUndefined();
    });
  });

  describe('Relationships', () => {
    let user, post;

    beforeEach(() => {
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

    test('should have user relationship', () => {
      const comment = new Comment({
        content: 'Test comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const commentUser = comment.user();
      expect(commentUser).toBeDefined();
      expect(commentUser.username).toBe('testuser');
    });

    test('should have post relationship', () => {
      const comment = new Comment({
        content: 'Test comment',
        userId: user.id,
        postId: post.id
      });
      comment.save();

      const commentPost = comment.post();
      expect(commentPost).toBeDefined();
      expect(commentPost.title).toBe('Test Post');
    });
  });
});