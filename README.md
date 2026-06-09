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

 API Documentation

This project follows RESTful API principles. Below is the detailed documentation for all available endpoints. 

### Base URL
`http://localhost:5000/api`

### Authentication Endpoints

#### A. User Registration
* **Endpoint:** `/auth/register`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "user" 
}
Success Response (201 Created):JSON{
  "message": "User registered successfully"
}
B. User LoginEndpoint: /auth/loginMethod: POSTHeaders: Content-Type: application/jsonRequest Body:JSON{
  "email": "john@example.com",
  "password": "securepassword123"
}
Success Response (200 OK):JSON{
  "token": "eyJhbGciOiJIUzI1NiIsIn...",
  "user": {
    "username": "john_doe",
    "role": "user"
  }
}
Task Management Endpoints (Protected)Note: All endpoints below require the Authorization header with a valid JWT Bearer token.Header Example: Authorization: Bearer <your_jwt_token>A. Fetch All TasksEndpoint: /tasksMethod: GETSuccess Response (200 OK):JSON[
  {
    "_id": "65fc1234567890abcdef1234",
    "title": "Complete Assignment",
    "description": "Finish the backend development assignment",
    "userId": "65fc0987654321fedcba4321",
    "createdAt": "2026-06-10T00:00:00.000Z"
  }
]
B. Create a New TaskEndpoint: /tasksMethod: POSTHeaders: Content-Type: application/jsonRequest Body:JSON{
  "title": "New Task Title",
  "description": "Detailed description of the task."
}
Success Response (201 Created):JSON{
  "message": "Task created successfully",
  "task": {
    "_id": "65fc1234567890abcdef1235",
    "title": "New Task Title",
    "description": "Detailed description of the task.",
    "userId": "65fc0987654321fedcba4321"
  }
}
C. Delete a TaskEndpoint: /tasks/:idMethod: DELETEURL Parameter: id (The unique ObjectId of the task)Success Response (200 OK):JSON{
  "message": "Task deleted successfully"
}
5. Short ScalabilityNote
To scale this Task Management System from a single-user prototype to a production-grade application capable of handling thousands of concurrent requests, the following architectural enhancements would be implemented:
1. Load Balancing & Horizontal ScalingCurrent State: The application runs on a single Node.js instance (single-threaded loop), which creates a single point of failure and limits performance.Scalability Plan: We can deploy multiple instances of this Node.js service across different servers or containers. A reverse proxy and Load Balancer (like Nginx or AWS ALB) will sit in front to distribute incoming HTTP traffic evenly using a Round-Robin algorithm.
2. Database Optimization & IndexingCurrent State: As the number of tasks grows into millions, fetching tasks using sequential scans will slow down significantly.Scalability Plan: We will implement Database Indexing on the userId field within the Tasks collection. This ensures that the query Tasks.find({ userId }) executes in $O(1)$ or $O(\log N)$ time complexity rather than performing a heavy collection scan.
3. Caching Layer (Redis)Current State: Every task fetch request hits the MongoDB database directly, causing high I/O operations.Scalability Plan: Introduce an in-memory data store like Redis. When a user requests their tasks, the system will first check the Redis cache. If it is a cache hit, data is served instantly. On a cache miss, data is fetched from MongoDB and stored in Redis with a Time-To-Live (TTL) expiration configuration.
4. Transition to Microservices ArchitectureCurrent State: The application is a monolith where Authentication and Task Management live in the same codebase.Scalability Plan: Break the system down into decoupled services:Auth Service: Dedicated solely to handling user signups, logins, and token verifications.Task Service: Dedicated entirely to CRUD operations.This segregation allows us to scale individual services independently based on demand (e.g., if task creation traffic is higher than user registration traffic, we can scale up only the Task Service).
