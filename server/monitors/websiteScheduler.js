const { checkAllWebsitess, saveChecks } = require("./websiteMoniters");
const { monitorWebsiteAlert } = require("./emailMoniter");

async function startWebsiteMonitoring() {
  let isChecking = false;

  async function startMonitoring() {
    if (isChecking) {
      console.log("Previous monitoring is still running");
      return;
    }

    isChecking = true;

    try {
      const results = await checkAllWebsitess();
      await Promise.all(
        results.map(async (result) => {
          await saveChecks(result);

          await monitorWebsiteAlert(result.name, result.status === "Up");
        }),
      );
      l;
    } catch (error) {
      console.log("Monitoring error:", error.message);
    } finally {
      isChecking = false;
    }
  }
  await startMonitoring();
  setInterval(startMonitoring, 2 * 60 * 1000);
}

module.exports = { startWebsiteMonitoring };
