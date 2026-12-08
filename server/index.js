const express = require("express");

const { getSystemInformation } = require("./system");
const { checkWebsiteUporDown } = require("./monitors/websiteMoniters");
const { checkserviceUporDown } = require("./monitors/serviceMoniter");

const app = express();
const PORT = 3000;

app.get("/api/systeminformation", async (req, res) => {
  try {
    const infor = await getSystemInformation();

    if (!infor) {
      return res.status(404).json({
        message: "Can't find the information for now",
      });
    }
    return res.json(infor);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "something went wrong, can't get the information rn" });
  }
});

app.get("/api/checkwebsiteupordown", async (req, res) => {
  try {
    const statusinfor = await checkWebsiteUporDown(req.query.url);

    if (!statusinfor) {
      return res.status(400).json({
        message: "can't determine whether the website is up or down",
      });
    }
    return res.json(statusinfor);
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "url might be invalid",
    });
  }
});

app.get("/api/checkserviceupordown", async (req, res) => {
  try {
    const status = await checkserviceUporDown(service);
    const service = req.query.service;
    const allowedSservices = ["mariadb", "cloudflared"];

    if (!service || !allowedSservices.includes(service)) {
      return res.status(400).json({
        message: "invalid service name or the service might be missing ",
      });
    }
    return res.json(status);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "can't determine whether the service is active or inactive",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on the port number: `, PORT);
});
