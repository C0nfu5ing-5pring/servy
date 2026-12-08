const { execFile } = require("child_process");

function checkserviceUporDown(service) {
  return new Promise((resolve, reject) => {
    execFile("systemctl", ["is-active", service], (error, stdout) => {
      const status = stdout.trim();

      if (status === "active") {
        resolve({
          service,
          status: "active",
        });
      } else if (status === "inactive" || status === "failed") {
        resolve({
          service,
          status,
        });
      } else {
        reject(error || new Error("not able to get the service status"));
      }
    });
  });
}

module.exports = { checkserviceUporDown };
