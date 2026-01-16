# Phase 4 Code Challenge - Blog API

A RESTful API for a blog application built with Node.js, Express, and in-memory data storage. This project demonstrates models with relationships, validations, REST routes, and proper response structure.

## Features

### Models, Relationships, and Validations
- **User Model**: Username and email validation, uniqueness constraints
- **Post Model**: Title and content validation, belongs to User
- **Comment Model**: Content validation, belongs to User and Post
- **Relationships**: Users have many posts and comments, Posts have many comments

### REST Routes
- **Users**: `GET /api/users`, `POST /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`, `DELETE /api/users/:id`
- **Posts**: `GET /api/posts`, `POST /api/posts`, `GET /api/posts/:id`, `PUT /api/posts/:id`, `DELETE /api/posts/:id`
- **Comments**: `GET /api/comments`, `POST /api/comments`, `GET /api/comments/:id`, `PUT /api/comments/:id`, `DELETE /api/comments/:id`

### Response Structure
All API responses follow a consistent structure:
```json
{
  "data": { /* resource data */ },
  "count": 5, // for collection responses
  "message": "Operation successful", // for mutations
  "error": "Error message" // for errors
}
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Testing
```bash
npm test
```

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

### Posts
- `GET /api/posts` - Get all posts (with user and comment count)
- `GET /api/posts/:id` - Get post by ID (with full user and comments data)
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update a post
- `DELETE /api/posts/:id` - Delete a post

### Comments
- `GET /api/comments` - Get all comments
- `GET /api/comments/:id` - Get comment by ID
- `POST /api/comments` - Create a new comment
- `PUT /api/comments/:id` - Update a comment
- `DELETE /api/comments/:id` - Delete a comment

## Data Validation

### User
- Username: Required, minimum 3 characters
- Email: Required, valid email format
- Uniqueness: Username and email must be unique

### Post
- Title: Required, minimum 5 characters
- Content: Required, minimum 10 characters
- User ID: Required, must reference existing user

### Comment
- Content: Required, non-empty
- User ID: Required, must reference existing user
- Post ID: Required, must reference existing post

## Testing

The project includes comprehensive tests for:
- Model validations
- CRUD operations
- Relationships
- API routes and responses

Run tests with:
```bash
npm test
```

## Project Structure

```
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── routes/
│   ├── users.js
│   ├── posts.js
│   └── comments.js
├── tests/
│   ├── User.test.js
│   ├── Post.test.js
│   ├── Comment.test.js
│   └── routes.test.js
├── server.js
├── package.json
├── .env
└── README.md
```