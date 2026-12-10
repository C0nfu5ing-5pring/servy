const express = require("express");
const { startWebsiteMonitoring } = require("./monitors/websiteScheduler.js");
const cors = require("cors");

const { getSystemInformation } = require("./system");
const {
  checkWebsiteUporDown,
  getAllWebsites,
  addWebsites,
  checkAllWebsitess,
  getSavdChecks,
  getWebsiteStats,
} = require("./monitors/websiteMoniters");
const { checkserviceUporDown } = require("./monitors/serviceMoniter");
const pool = require("./database/db.js");

const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());
const cors = require("cors");

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://servy-ruby.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.get("/api/systeminformation", async (req, res) => {
  try {
    const info = await getSystemInformation();

    return res.json(info);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Unable to get system information",
    });
  }
});

app.get("/api/checkwebsiteupordown", async (req, res) => {
  try {
    const url = req.query.url;

    if (!url) {
      return res.status(400).json({
        message: "Website URL is required",
      });
    }
    const parsedURL = new URL(url);

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      return res.status(400).json({
        message: "Only HTTP and HTTPS URLs are supported",
      });
    }

    const status = await checkWebsiteUporDown(parsedURL.href);

    return res.json(status);
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      message: "Invalid URL or unable to check website",
    });
  }
});

app.get("/api/websites", async (req, res) => {
  try {
    const websites = await getAllWebsites();
    return res.json(websites);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Unable to fetch websites",
    });
  }
});

app.get("/api/services", async (req, res) => {
  const services = ["mariadb", "cloudflared"];

  try {
    const results = await Promise.all(
      services.map((service) => checkserviceUporDown(service)),
    );

    return res.json(results);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Unable to determine service status",
    });
  }
});

app.get("/api/checkAllwebsites", async (req, res) => {
  try {
    const results = await checkAllWebsitess();
    return res.json(results);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "couldn't get the names of the websites" });
  }
});

app.get("/api/websites/:id/checks", async (req, res) => {
  try {
    const websiteId = Number(req.params.id);

    if (!Number.isInteger(websiteId)) {
      return res.status(400).json({
        message: "website id is not correct. it can't contain alphabets",
      });
    }
    const records = await getSavdChecks(websiteId);
    return res.json(records);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "couldn't get the cheks rn" });
  }
});

app.get("/api/websites/:id/stats", async (req, res) => {
  try {
    const websiteId = Number(req.params.id);

    if (!Number.isInteger(websiteId)) {
      return res.status(400).json({
        message: "id is not correct",
      });
    }

    const stats = await getWebsiteStats(websiteId);

    return res.json(stats);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "unable to fetch stats rn" });
  }
});

async function startServer() {
  try {
    const connection = await pool.getConnection();

    console.log("Connected to database!");
    connection.release();

    const websiteId = await addWebsites(
      "Solve It",
      "https://solve-it-nine.vercel.app/",
    );

    console.log("Website added with ID:", websiteId);
    startWebsiteMonitoring();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
