const si = require("systeminformation");

async function getSystemInformation() {
  const [cpuDet, cpuTemp, memoryDet, diskDet, networkDet, uptimeDet] =
    await Promise.all([
      si.currentLoad(),
      si.cpuTemperature(),
      si.mem(),
      si.fsSize(),
      si.networkStats(),
      si.time(),
    ]);

  return {
    cpuInfo: {
      usage: cpuDet.currentLoad,
      temperature: cpuTemp.main,
    },

    memoryInfo: {
      total: memoryDet.total,
      used: memoryDet.used,
      free: memoryDet.free,
      usage: (memoryDet.used / memoryDet.total) * 100,
    },

    storageInfo: diskDet.map((item) => ({
      filesystem: item.fs,
      mount: item.mount,
      total: item.size,
      used: item.used,
      available: item.available,
      usage: item.use,
    })),

    uptimeInfo: uptimeDet.uptime,

    networkInfor: networkDet.map((item) => ({
      interface: item.iface,
      upload: item.tx_sec,
      download: item.rx_sec,
    })),
  };
}

module.exports = { getSystemInformation };
