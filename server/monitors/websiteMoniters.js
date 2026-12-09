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
    const [rows] = await pool.query("SELECT * FROM websites");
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
    console.log(error);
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

module.exports = {
  checkWebsiteUporDown,
  getAllWebsites,
  addWebsites,
  checkAllWebsitess,
  saveChecks,
};
