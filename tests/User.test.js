const User = require('../models/User');

describe('User Model', () => {
  beforeEach(() => {
    // Clear users array before each test
    User.all().length = 0;
  });

  describe('Validation', () => {
    test('should validate valid user data', () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com'
      };

      const errors = User.validate(userData);
      expect(errors).toHaveLength(0);
    });

    test('should require username with minimum length', () => {
      const userData = {
        username: 'ab',
        email: 'test@example.com'
      };

      const errors = User.validate(userData);
      expect(errors).toContain('Username must be at least 3 characters long');
    });

    test('should require valid email', () => {
      const userData = {
        username: 'testuser',
        email: 'invalid-email'
      };

      const errors = User.validate(userData);
      expect(errors).toContain('Valid email is required');
    });

    test('should prevent duplicate usernames and emails', () => {
      const user1 = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user1.save();

      const userData2 = {
        username: 'testuser',
        email: 'different@example.com'
      };

      const errors = User.validate(userData2);
      expect(errors).toContain('Username or email already exists');
    });
  });

  describe('CRUD Operations', () => {
    test('should create and save a user', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });

      const savedUser = user.save();
      expect(savedUser.id).toBeDefined();
      expect(savedUser.username).toBe('testuser');
      expect(savedUser.email).toBe('test@example.com');
    });

    test('should find user by id', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const foundUser = User.find(user.id);
      expect(foundUser).toBeDefined();
      expect(foundUser.username).toBe('testuser');
    });

    test('should return all users', () => {
      const user1 = new User({ username: 'user1', email: 'user1@example.com' });
      const user2 = new User({ username: 'user2', email: 'user2@example.com' });
      user1.save();
      user2.save();

      const allUsers = User.all();
      expect(allUsers).toHaveLength(2);
    });

    test('should update a user', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const updatedUser = new User({
        ...user,
        username: 'updateduser'
      });
      updatedUser.save();

      const foundUser = User.find(user.id);
      expect(foundUser.username).toBe('updateduser');
    });

    test('should delete a user', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      const deleted = user.destroy();
      expect(deleted).toBe(true);

      const foundUser = User.find(user.id);
      expect(foundUser).toBeUndefined();
    });
  });

  describe('Relationships', () => {
    test('should have posts relationship', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      // This would normally test the posts() method
      // but requires Post model to be set up
      expect(typeof user.posts).toBe('function');
    });

    test('should have comments relationship', () => {
      const user = new User({
        username: 'testuser',
        email: 'test@example.com'
      });
      user.save();

      expect(typeof user.comments).toBe('function');
    });
  });
});