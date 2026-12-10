"use client";

import { useEffect, useState } from "react";
import { getSystemInformation } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function SystemInformation() {
  const [systemInfor, setSystemInfor] = useState(null);
  const [error, setError] = useState(null);
  const [websites, setWebsites] = useState([]);
  const [websiteError, setWebsiteError] = useState(null);
  const router = useRouter();
  const [websiteLoading, setWebsiteLoading] = useState(true);
  const [serviceError, setServiceError] = useState([]);
  const [services, setServices] = useState([]);
  const [serviceLoading, setServiceLoading] = useState(true);

  useEffect(() => {
    let tid;
    let cancel = false;

    async function fetchSystemInfor() {
      try {
        const data = await getSystemInformation();

        if (!cancel) {
          setSystemInfor(data);
          setError(null);
        }
      } catch (error) {
        if (!cancel) {
          setError(error.message);
        }
      } finally {
        if (!cancel) {
          tid = setTimeout(fetchSystemInfor, 5000);
        }
      }
    }

    fetchSystemInfor();

    return () => {
      cancel = true;
      clearTimeout(tid);
    };
  }, []);

  useEffect(() => {
    let tid;
    let cancell = false;

    async function fetchServices() {
      try {
        const response = await fetch("http://localhost:3000/api/services");

        if (!response.ok) {
          throw new Error("Couldn't fetch services");
        }

        const data = await response.json();

        if (!cancell) {
          setServices(data);
          setServiceError(null);
        }
      } catch (error) {
        if (!cancell) {
          setServiceError(error.message);
        }
      } finally {
        if (!cancell) {
          setServiceLoading(false);
          tid = setTimeout(fetchServices, 5000);
        }
      }
    }

    fetchServices();

    return () => {
      cancell = true;
      clearTimeout(tid);
    };
  }, []);

  useEffect(() => {
    let tid;
    let cancell = false;

    async function fetchServices() {
      try {
        const results = await Promise.all(
          allowedServices.map(async (service) => {
            const response = await fetch(
              `http://localhost:3000/api/checkserviceupordown?service=${service}`,
            );

            if (!response.ok) {
              throw new Error(`Couldn't fetch ${service}`);
            }

            return response.json();
          }),
        );

        if (!cancell) {
          setServices(results);
          setServiceError(null);
        }
      } catch (error) {
        if (!cancell) {
          setServiceError(error.message);
        }
      } finally {
        if (!cancell) {
          setServiceLoading(false);
          tid = setTimeout(fetchServices, 5000);
        }
      }
    }

    fetchServices();

    return () => {
      cancell = true;
      clearTimeout(tid);
    };
  }, []);

  if (error) {
    return <p>Something went wrong: {error}</p>;
  }

  if (!systemInfor) {
    return <p>Loading system information...</p>;
  }

  const totalRAM = systemInfor.memoryInfo.total / 1024 ** 3;
  const usedRAM = systemInfor.memoryInfo.used / 1024 ** 3;

  const rootStorage = systemInfor.storageInfo.find(
    (disk) => disk.mount === "/",
  );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <div className="rounded-xl border-gray-200 bg-white p-5 shadow-lg hover:scale-101 transition-all cursor-pointer hover:shadow-2xl">
          <h2 className="text-lg font-semibold mb-4  text-gray-800">
            CPU Info
          </h2>

          <p className="text-3xl font-bold text-gray-900">
            {systemInfor.cpuInfo.temperature ?? "N/A"}
            {systemInfor.cpuInfo.temperature != null ? "°C" : ""}
          </p>

          <p className="text-sm mt-1 text-gray-500">CPU Temperature</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-lg hover:scale-101 transition-all cursor-pointer hover:shadow-2xl">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Storage Info
          </h2>

          {rootStorage ? (
            <>
              <p className="text-3xl font-bold text-gray-900">
                {(rootStorage.size / 1024 ** 3).toFixed(2)} GiB
              </p>

              <p className="text-sm text-gray-500 mt-1">Total Storage</p>

              <div className="flex flex-col mt-3 text-sm">
                <span className="text-gray-500">
                  Used: {(rootStorage.used / 1024 ** 3).toFixed(2)} GiB
                </span>

                <span className="text-gray-500">
                  Available: {(rootStorage.available / 1024 ** 3).toFixed(2)}
                  GiB
                </span>
              </div>
            </>
          ) : (
            <p className="text-gray-500">Storage information unavailable.</p>
          )}
        </div>

        <div className="rounded-xl border-gray-200 bg-white p-5 shadow-lg hover:scale-101 transition-all cursor-pointer hover:shadow-2xl">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">
            Memory Info
          </h2>

          <p className="text-3xl font-bold text-gray-900">
            {usedRAM.toFixed(2)} GiB
          </p>

          <p className="text-sm  mt-1 text-gray-500">
            Used out of {totalRAM.toFixed(2)} GiB
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5">
        <div className="rounded-xl h-150 border-gray-200 bg-white p-5 shadow-lg">
          <h2 className="text-lg font-semibold mb-4  text-gray-800">
            Website Monitor
          </h2>

          {websiteLoading && <p>Loading websites...</p>}
          {websiteError && <p className="text-red-500">{websiteError}</p>}

          {!websiteLoading && !websiteError && (
            <div className="flex flex-col gap-3">
              {websites.map((website, index) => (
                <div
                  key={website.id ?? index}
                  className="border border-gray-200 rounded-lg p-4 cursor-pointer"
                  onClick={() => {
                    window.open(website.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800">
                      {website.name ?? website.url}
                    </h3>

                    <span
                      className={
                        website.status === "Up"
                          ? "text-green-500 font-semibold"
                          : "text-red-500 font-semibold"
                      }
                    >
                      {website.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">{website.url}</p>

                  <p className="text-sm text-gray-600 mt-2">
                    Response time: {website.timeTakenToRespond ?? "N/A"} ms
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="rounded-xl h-150 border-gray-200 bg-white p-5 shadow-lg">
          <h2 className="text-lg font-semibold mb-4  text-gray-800">
            Website Monitor
          </h2>

          {websiteLoading && <p>Loading services...</p>}
          {websiteError && <p className="text-red-500">{websiteError}</p>}

          {!websiteLoading && !websiteError && (
            <div className="flex flex-col gap-3">
              {websites.map((website, index) => (
                <div
                  key={website.id ?? index}
                  className="border border-gray-200 rounded-lg p-4 cursor-pointer"
                  onClick={() => {
                    window.open(website.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800">
                      {website.name ?? website.url}
                    </h3>

                    <span
                      className={
                        website.status === "Up"
                          ? "text-green-500 font-semibold"
                          : "text-red-500 font-semibold"
                      }
                    >
                      {website.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">{website.url}</p>

                  <p className="text-sm text-gray-600 mt-2">
                    Response time: {website.timeTakenToRespond ?? "N/A"} ms
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
