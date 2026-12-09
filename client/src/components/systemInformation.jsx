"use client";

import { useEffect, useState } from "react";
import { getSystemInformation } from "../../lib/api";

export default function SystemInformation() {
  const [systemInfor, setSystemInfor] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSystemInfor() {
      try {
        const data = await getSystemInformation();
        setSystemInfor(data);
      } catch (error) {
        setError(error.message);
      }
    }

    fetchSystemInfor();
  }, []);

  if (error) {
    return (
      <>
        <p>something went wrong</p>
      </>
    );
  }
  if (!systemInfor) {
    return (
      <>
        <p>couldn't get the system information</p>
      </>
    );
  }

  const totalRAM = systemInfor.memoryInfo.total / 1024 ** 3;
  const usedRAM = systemInfor.memoryInfo.used / 1024 ** 3;

  return (
    <>
      <div className="">
        <p>CPU: {usedRAM.toFixed(2)} GiB</p>
        <p>CPU Temp: {systemInfor.cpuInfo.temperature}</p>
        <p>Total RAM: {totalRAM} GiB</p>
        <p>Used RAM: {usedRAM.toFixed(2)} GiB</p>
      </div>
    </>
  );
}
