const pool = require("../database/db.js");

async function checkWebsiteUporDown(url) {
  const start = Date.now();

  try {
    const res = await fetch(url);
    const end = Date.now();
    return {
      url,
      status: res.ok ? "Up" : "Down",
      statusCode: res.status,
      timeTakenToRespond: end - start,
    };
  } catch (error) {
    return {
      url,
      status: "Down",
      statusCode: null,
      timeTakenToRespond: null,
      error: error.message,
    };
  }
}

async function getAllWebsites() {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM websites WHERE is_active = TRUE",
    );
    return rows;
  } catch (error) {
    console.error("Error fetching websites:", error);
    throw error;
  }
}

async function addWebsites(name, url) {
  try {
    const [existingWebsites] = await pool.query(
      "SELECT id FROM websites WHERE url = ? LIMIT 1",
      [url],
    );

    if (existingWebsites.length > 0) {
      console.log("Website already exists!");

      return existingWebsites[0].id;
    }
    const [result] = await pool.query(
      "INSERT INTO websites (name, url, is_active) VALUES (?, ?, ?)",
      [name, url, true],
    );

    return result.insertId;
  } catch (error) {
    console.error("Error adding website:", error);
    throw error;
  }
}

async function checkAllWebsitess() {
  try {
    const allWebsites = await getAllWebsites();
    const results = [];

    for (const website of allWebsites) {
      const status = await checkWebsiteUporDown(website.url);
      results.push({
        website_id: website.id,
        name: website.name,
        ...status,
      });
    }
    return results;
  } catch (error) {
    console.error("Error checking websites:", error.message);
    throw error;
  }
}

async function saveChecks(result) {
  try {
    const [res] = await pool.query(
      "INSERT INTO website_checks (website_id, status, status_code, response_time) VALUES (?, ?, ?, ?);",
      [
        result.website_id,
        result.status,
        result.statusCode,
        result.timeTakenToRespond,
      ],
    );
    return res.insertId;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
}

async function getSavdChecks(webId) {
  try {
    const [results] = await pool.query(
      "SELECT * FROM website_checks WHERE website_id = ? ORDER BY checked_at DESC;",
      [webId],
    );
    return results;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
}

async function getWebsiteStats(webId) {
  try {
    const [records] = await pool.query(
      "SELECT COUNT(*) AS total_checks, SUM(CASE WHEN status = 'Up' THEN 1 ELSE 0 END) AS successful_checks, SUM(CASE WHEN status = 'Down' THEN 1 ELSE 0 END) AS failed_checks, COALESCE(ROUND(SUM(CASE WHEN status = 'Up' THEN 1 ELSE 0 END)/ NULLIF(COUNT(*), 0) * 100,2),0) AS uptime_percent, ROUND(AVG(response_time), 2) AS avg_response_time FROM website_checks WHERE website_id = ?;",
      [webId],
    );

    const {
      total_checks,
      successful_checks,
      failed_checks,
      uptime_percent,
      avg_response_time,
    } = records[0];

    return {
      total_checks,
      successful_checks,
      failed_checks,
      uptime_percentage: uptime_percent,
      average_response_time: avg_response_time,
    };
  } catch (error) {
    console.log(error.message);
    throw error;
  }
}

module.exports = {
  checkWebsiteUporDown,
  getAllWebsites,
  addWebsites,
  checkAllWebsitess,
  saveChecks,
  getSavdChecks,
  getWebsiteStats,
};
