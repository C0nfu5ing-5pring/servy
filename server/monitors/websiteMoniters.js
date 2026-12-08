async function checkWebsiteUporDown(url) {
  const start = Date.now();

  try {
    const res = await fetch(url);
    const end = Date.now();
    const timeTakenToRespond = end - start;

    return {
      url: url,
      status: res.ok ? "Up" : "Down",
      statusCode: res.status,
      timeTakenToRespond: timeTakenToRespond,
    };
  } catch (error) {
    return {
      url: url,
      status: "Down",
      statusCode: null,
      timeTakenToRespond: null,
      error: error.message,
    };
  }
}

module.exports = { checkWebsiteUporDown };
