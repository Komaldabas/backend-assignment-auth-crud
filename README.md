# Task Management System( Backend)
### How to Run:
1. run `npm install` to install dependencies.
2. Create a `.env` file and add `MONGO_URI`, `port=5000`, and `JWT_SECRET`.
3. Run ` node server.js` to start the server.

### API Endpoints:
- POST `/api/auth/register` -User Registration
- POST `/api/auth/login` - User Login
- GET `/api/tasks` -Fetch Tasks (Protected)
-POST ` /api/tasks` - Create Task (Protected)
- DELETE `/api/tasks/:id` - Delete Task (Protected)