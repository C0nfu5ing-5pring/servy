const { checkAllWebsitess } = require("./websiteMoniters");

async function startWebsiteMonitoring() {
  let isChekcing = false;

  async function startMonitoring() {
    if (isChekcing) {
      console.log("prev monitoring is still up");
      return;
    }

    isChekcing = true;

    try {
      const results = await checkAllWebsitess();
      console.log(results);
    } catch (error) {
      console.log(error.message);
    } finally {
      isChekcing = false;
    }
  }
  await startMonitoring();
  setInterval(startMonitoring, 2 * 6 * 1000);
}

module.exports = { startWebsiteMonitoring };
