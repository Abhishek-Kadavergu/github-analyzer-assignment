const mysql = require("mysql2/promise");
const dbConfig = require("./database");

const pool = mysql.createPool(dbConfig);

const initializeDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\`;`,
    );
    await connection.changeUser({ database: dbConfig.database });

    const createTableQuery = `
            CREATE TABLE IF NOT EXISTS github_profiles (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                name VARCHAR(255),
                bio TEXT,
                avatar_url VARCHAR(255),
                profile_url VARCHAR(255),
                company VARCHAR(255),
                location VARCHAR(255),
                blog VARCHAR(255),
                twitter_username VARCHAR(255),
                public_repos INT,
                public_gists INT,
                followers INT,
                following INT,
                account_created_at DATETIME,
                account_age_years INT,
                repo_follower_ratio FLOAT,
                followers_per_repo FLOAT,
                activity_score INT,
                popularity_score FLOAT,
                profile_strength VARCHAR(50),
                last_analyzed_at DATETIME,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX (username),
                INDEX (followers)
            );
        `;
    await connection.query(createTableQuery);
    connection.release();
    console.log("Database and table initialized successfully.");
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1);
  }
};

module.exports = { pool, initializeDatabase };
