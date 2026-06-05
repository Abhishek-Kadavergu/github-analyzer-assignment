const { pool } = require("../config/db");

const findProfileByUsername = async (username) => {
  const [rows] = await pool.query(
    "SELECT * FROM github_profiles WHERE username = ?",
    [username],
  );
  return rows[0];
};

const createProfile = async (profileData) => {
  const [result] = await pool.query("INSERT INTO github_profiles SET ?", [
    profileData,
  ]);
  return { id: result.insertId, ...profileData };
};

const updateProfile = async (username, profileData) => {
  await pool.query("UPDATE github_profiles SET ? WHERE username = ?", [
    profileData,
    username,
  ]);
  return findProfileByUsername(username);
};

const findAllProfiles = async (options) => {
  const { page, limit, sortBy, order } = options;
  const offset = (page - 1) * limit;

  const query = `
        SELECT * FROM github_profiles
        ORDER BY ?? ${order.toUpperCase()}
        LIMIT ?
        OFFSET ?
    `;

  const [rows] = await pool.query(query, [sortBy, limit, offset]);
  return rows;
};

const countAllProfiles = async () => {
  const [rows] = await pool.query(
    "SELECT COUNT(*) as count FROM github_profiles",
  );
  return rows[0].count;
};

const deleteProfileByUsername = async (username) => {
  const [result] = await pool.query(
    "DELETE FROM github_profiles WHERE username = ?",
    [username],
  );
  return result.affectedRows > 0;
};

const findTopFollowed = async (limit = 10) => {
  const [rows] = await pool.query(
    "SELECT * FROM github_profiles ORDER BY followers DESC LIMIT ?",
    [limit],
  );
  return rows;
};

const findTopRepositories = async (limit = 10) => {
  const [rows] = await pool.query(
    "SELECT * FROM github_profiles ORDER BY public_repos DESC LIMIT ?",
    [limit],
  );
  return rows;
};

const findStrongProfiles = async () => {
  const [rows] = await pool.query(
    "SELECT * FROM github_profiles WHERE profile_strength IN (?, ?)",
    ["Strong", "Influencer"],
  );
  return rows;
};

const getSummary = async () => {
  const [totalProfiles] = await pool.query(
    "SELECT COUNT(*) as total FROM github_profiles",
  );
  const [avgFollowers] = await pool.query(
    "SELECT AVG(followers) as average FROM github_profiles",
  );
  const [avgRepos] = await pool.query(
    "SELECT AVG(public_repos) as average FROM github_profiles",
  );
  const [strongestProfile] = await pool.query(
    "SELECT * FROM github_profiles ORDER BY followers DESC, public_repos DESC LIMIT 1",
  );
  const [mostFollowedProfile] = await pool.query(
    "SELECT * FROM github_profiles ORDER BY followers DESC LIMIT 1",
  );

  return {
    total_profiles_analyzed: totalProfiles[0].total,
    average_followers: avgFollowers[0].average,
    average_repositories: avgRepos[0].average,
    strongest_profile: strongestProfile[0],
    most_followed_profile: mostFollowedProfile[0],
  };
};

module.exports = {
  findProfileByUsername,
  createProfile,
  updateProfile,
  findAllProfiles,
  countAllProfiles,
  deleteProfileByUsername,
  findTopFollowed,
  findTopRepositories,
  findStrongProfiles,
  getSummary,
};
