# GitHub Profile Analyzer API

## Project Overview

This project is a production-ready REST API for analyzing GitHub user profiles. It fetches data from the GitHub Public API, performs analysis, and stores the results in a MySQL database. The API provides endpoints for analyzing, retrieving, deleting, and re-analyzing profiles, as well as statistical endpoints for insights into the analyzed data.

## Architecture

The application follows a modular and scalable MVC (Model-View-Controller) architecture.

- **`src/config`**: Contains configuration files for the database and other services.
- **`src/controllers`**: Handles incoming requests, validates input, and calls the appropriate services.
- **`src/services`**: Contains the business logic of the application.
- **`src/models`**: Manages data and database interactions.
- **`src/routes`**: Defines the API endpoints and maps them to controllers.
- **`src/middlewares`**: Contains middleware for error handling, validation, and security.
- **`src/utils`**: Includes utility functions for calculations and other tasks.
- **`src/app.js`**: The main Express application file where middleware and routes are configured.
- **`src/server.js`**: The entry point of the application, responsible for starting the server and initializing the database.

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/github-profile-analyzer-api.git
    cd github-profile-analyzer-api
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Environment Variables

Create a `.env` file in the root of the project and add the following environment variables:

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=github_analyzer
```

### Database Setup

The application will automatically create the database and the `github_profiles` table when it starts. Ensure your MySQL server is running and the credentials in the `.env` file are correct.

### Running the Application

- **Development mode (with hot-reloading):**

  ```bash
  npm run dev
  ```

- **Production mode:**
  ```bash
  npm start
  ```

The server will start on the port specified in your `.env` file (default is 3000).

## API Documentation

### Analyze GitHub Profile

- **Endpoint:** `POST /api/profiles/analyze/:username`
- **Description:** Fetches a user's GitHub profile, analyzes it, and stores it in the database. If the profile already exists, it will be updated.
- **Example Request:**
  ```bash
  curl -X POST http://localhost:3000/api/profiles/analyze/octocat
  ```
- **Example Response:**
  ```json
  {
      "success": true,
      "message": "Profile analyzed and stored successfully.",
      "data": {
          "id": 1,
          "username": "octocat",
          "name": "The Octocat",
          ...
      }
  }
  ```

### Fetch All Analyzed Profiles

- **Endpoint:** `GET /api/profiles`
- **Description:** Retrieves a paginated, sorted, and filtered list of all analyzed profiles.
- **Query Parameters:**
  - `page` (optional, default: 1)
  - `limit` (optional, default: 10)
  - `sortBy` (optional, default: `followers`, options: `followers`, `public_repos`, `created_at`)
  - `order` (optional, default: `desc`, options: `asc`, `desc`)
- **Example Request:**
  ```bash
  curl "http://localhost:3000/api/profiles?page=1&limit=5&sortBy=public_repos&order=desc"
  ```
- **Example Response:**
  ```json
  {
      "success": true,
      "data": [
          { "id": 1, "username": "octocat", ... },
          ...
      ],
      "pagination": {
          "total": 100,
          "page": 1,
          "limit": 5,
          "totalPages": 20
      }
  }
  ```

### Fetch Single Profile

- **Endpoint:** `GET /api/profiles/:username`
- **Description:** Retrieves the complete stored analysis for a single profile.
- **Example Request:**
  ```bash
  curl http://localhost:3000/api/profiles/octocat
  ```

### Delete Profile

- **Endpoint:** `DELETE /api/profiles/:username`
- **Description:** Deletes a stored profile analysis from the database.
- **Example Request:**
  ```bash
  curl -X DELETE http://localhost:3000/api/profiles/octocat
  ```

### Reanalyze Profile

- **Endpoint:** `PUT /api/profiles/reanalyze/:username`
- **Description:** Fetches the latest data from GitHub and updates the stored analysis.
- **Example Request:**
  ```bash
  curl -X PUT http://localhost:3000/api/profiles/reanalyze/octocat
  ```

### Statistics Endpoints

- **`GET /api/stats/top-followed`**: Returns the top 10 most followed users.
- **`GET /api/stats/top-repositories`**: Returns the top 10 users with the most repositories.
- **`GET /api/stats/strong-profiles`**: Returns all users with a "Strong" or "Influencer" profile strength.
- **`GET /api/stats/summary`**: Returns a summary of all analyzed profiles.

## Deployment

To deploy this application, you can use platforms like Heroku, AWS, or DigitalOcean.

1.  **Set Environment Variables:** Configure the environment variables on your deployment platform.
2.  **Build and Start:** Use the `npm start` command to run the application in production.
3.  **Database:** Ensure your production database is accessible from your deployment environment.

---
