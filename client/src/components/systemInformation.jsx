"use client";

import { useEffect, useState } from "react";
import { getSystemInformation } from "../../lib/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SystemInformation({ onLastCheckedChange }) {
  const [systemInfor, setSystemInfor] = useState(null);
  const [error, setError] = useState(null);

  const [websites, setWebsites] = useState([]);
  const [websiteError, setWebsiteError] = useState(null);
  const [websiteLoading, setWebsiteLoading] = useState(true);

  const [services, setServices] = useState([]);
  const [serviceError, setServiceError] = useState(null);
  const [serviceLoading, setServiceLoading] = useState(true);

  useEffect(() => {
    let tid;
    let cancelled = false;

    async function fetchSystemInfor() {
      try {
        const data = await getSystemInformation();

        if (!cancelled) {
          setSystemInfor(data);
          setError(null);
          onLastCheckedChange(Date.now());
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message);
        }
      } finally {
        if (!cancelled) {
          tid = setTimeout(fetchSystemInfor, 5000);
        }
      }
    }

    fetchSystemInfor();

    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
  }, []);

  useEffect(() => {
    let tid;
    let cancelled = false;

    async function fetchWebsites() {
      try {
        const response = await fetch(`${API_URL}/api/checkAllwebsites`);

        if (!response.ok) {
          throw new Error("Couldn't fetch websites");
        }

        const data = await response.json();

        if (!cancelled) {
          setWebsites(data);
          setWebsiteError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setWebsiteError(error.message);
        }
      } finally {
        if (!cancelled) {
          setWebsiteLoading(false);
          tid = setTimeout(fetchWebsites, 2 * 60 * 1000);
        }
      }
    }

    fetchWebsites();

    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
  }, []);

  useEffect(() => {
    let tid;
    let cancelled = false;

    async function fetchServices() {
      try {
        const response = await fetch(`${API_URL}/api/services`);

        if (!response.ok) {
          throw new Error("Couldn't fetch services");
        }

        const data = await response.json();

        if (!cancelled) {
          setServices(data);
          setServiceError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setServiceError(error.message);
        }
      } finally {
        if (!cancelled) {
          setServiceLoading(false);
          tid = setTimeout(fetchServices, 2 * 60 * 1000);
        }
      }
    }

    fetchServices();

    return () => {
      cancelled = true;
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
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-lg hover:scale-101 transition-all cursor-pointer hover:shadow-2xl">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">CPU Info</h2>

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
                {(rootStorage.used / 1024 ** 3).toFixed(2)} GiB
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Used out of {(rootStorage.total / 1024 ** 3).toFixed(2)} GiB
              </p>

              <div className="flex flex-col mt-3 text-sm">
                <span className="text-gray-500">
                  Available: {(rootStorage.available / 1024 ** 3).toFixed(2)}{" "}
                  GiB
                </span>
              </div>
            </>
          ) : (
            <p className="text-gray-500">Storage information unavailable.</p>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-lg hover:scale-101 transition-all cursor-pointer hover:shadow-2xl">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">
            Memory Info
          </h2>

          <p className="text-3xl font-bold text-gray-900">
            {usedRAM.toFixed(2)} GiB
          </p>

          <p className="text-sm mt-1 text-gray-500">
            Used out of {totalRAM.toFixed(2)} GiB
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5">
        <div className="rounded-xl h-150 border border-gray-200 bg-white p-5 shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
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

              {websites.length === 0 && (
                <p className="text-gray-500">No websites found.</p>
              )}
            </div>
          )}
        </div>

        <div className="rounded-xl h-150 border border-gray-200 bg-white p-5 shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Service Monitor
          </h2>

          {serviceLoading && <p>Loading services...</p>}

          {serviceError && <p className="text-red-500">{serviceError}</p>}

          {!serviceLoading && !serviceError && (
            <div className="flex flex-col gap-3">
              {services.map((service, index) => (
                <div
                  key={service.name ?? index}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800">
                      {service.service}
                    </h3>

                    <span
                      className={
                        service.status === "active"
                          ? "text-green-500 font-semibold"
                          : "text-red-500 font-semibold"
                      }
                    >
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}

              {services.length === 0 && (
                <p className="text-gray-500">No services found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
