module.exports = { monitorWebsiteAlert };
const { sendEmailAlret } = require("../email.js");
const maxFails = 2;

const websiteStates = new Map();

async function monitorWebsiteAlert(website, isUpOrNo) {
  const websiteKey = String(website).toLowerCase();

  if (!websiteStates.has(websiteKey)) {
    websiteStates.set(websiteKey, {
      failures: 0,
      alertSent: false,
    });
  }

  const state = websiteStates.get(websiteKey);

  if (isUpOrNo) {
    if (state.alertSent) {
      console.log(`${website} is back up`);
    }

    state.failures = 0;
    state.alertSent = false;
    return;
  }

  state.failures++;

  console.log(`${website} failed ${state.failures}/${maxFails} checks`);

  if (state.failures >= maxFails && !state.alertSent) {
    const emailSent = await sendEmailAlret(website);

    if (emailSent) {
      state.alertSent = true;
    }
  }
}

module.exports = { monitorWebsiteAlert };
