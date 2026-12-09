const { checkAllWebsitess, saveChecks } = require("./websiteMoniters");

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
      await Promise.all(
        results.map((result) => {
          saveChecks(result);
        }),
      );
    } catch (error) {
      console.log(error.message);
    } finally {
      isChekcing = false;
    }
  }
  await startMonitoring();
  setInterval(startMonitoring, 2 * 60 * 1000);
}

module.exports = { startWebsiteMonitoring };
