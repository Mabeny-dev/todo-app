# Todo App

A full-stack todo application built with Node.js, Express.js, and SQLite. This app allows users to register, login, and manage their personal todo lists with authentication.

## Features

- User registration and login with JWT authentication
- Create, read, update, and delete todos
- Filter todos by status (All, Open, Complete)
- Responsive web interface
- Secure password hashing with bcrypt
- SQLite database for data persistence

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (in-memory)
- **Authentication**: JWT (JSON Web Tokens), bcrypt for password hashing
- **Frontend**: HTML, CSS, JavaScript (Vanilla JS)
- **Styling**: Custom CSS with Font Awesome icons

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Todo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your JWT secret:
   ```
   JWT_SECRET=your-secret-key-here
   PORT=8000
   ```

4. Run the application:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:8000`.

## Usage

1. Open your browser and navigate to `http://localhost:8000`.
2. Register a new account or login with existing credentials.
3. Once logged in, you can:
   - View all your todos
   - Add new todos
   - Mark todos as complete
   - Delete todos
   - Filter todos by status

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
  - Body: `{ "username": "email@example.com", "password": "password" }`
- `POST /auth/login` - Login user
  - Body: `{ "username": "email@example.com", "password": "password" }`

### Todos (Protected routes - require Authorization header with JWT token)
- `GET /todos` - Get all todos for the authenticated user
- `POST /todos` - Create a new todo
  - Body: `{ "task": "Your todo task" }`
- `PUT /todos/:id` - Update a todo (mark as complete/incomplete)
  - Body: `{ "completed": true/false }`
- `DELETE /todos/:id` - Delete a todo

## Project Structure

```
Todo-app/
├── package.json
├── Todo-app.rest          # REST client for API testing
├── public/
│   ├── index.html         # Main HTML file
│   ├── styles.css         # Main styles
│   └── fanta.css          # Additional styles
└── src/
    ├── server.js          # Main server file
    ├── db.js              # Database setup
    ├── middleware/
    │   └── authMiddleware.js  # JWT authentication middleware
    └── routes/
        ├── authRoutes.js   # Authentication routes
        └── todoRoutes.js   # Todo CRUD routes
```

## Environment Variables

- `JWT_SECRET`: Secret key for JWT token signing (required)
- `PORT`: Port number for the server (default: 8000)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License - see the package.json file for details.

## Author

John Mabeny