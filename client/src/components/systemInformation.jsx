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
          tid = setTimeout(fetchSystemInfor, 2 * 60 * 1000);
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
        <div className="rounded-xl border-3 bg-white border-gray-950  p-5 shadow-lg cursor-pointer ">
          <h2 className="text-lg md:text-2xl font-semibold mb-4 text-gray-800  ">
            CPU Info
          </h2>

          <p className="text-3xl lg:text-5xl font-bold text-[#ff5a5f]">
            {systemInfor.cpuInfo.temperature ?? "N/A"}
            {systemInfor.cpuInfo.temperature != null ? "°C" : ""}
          </p>

          <p className="text-sm lg:text-base font-semibold text-gray-500  ">
            CPU Temperature
          </p>
        </div>

        <div className="rounded-xl border-gray-950 bg-white p-5 border-3 shadow-lg cursor-pointer ">
          <h2 className="text-lg md:text-2xl font-semibold mb-4 text-gray-800  ">
            Storage Info
          </h2>

          {rootStorage ? (
            <>
              <p className="text-3xl lg:text-5xl  font-bold text-[#ff5a5f]">
                {(rootStorage.used / 1024 ** 3).toFixed(2)} GiB
              </p>

              <p className="text-sm lg:text-base text-gray-500 mt-1">
                Used out of {(rootStorage.total / 1024 ** 3).toFixed(2)} GiB
              </p>

              <div className="flex flex-col lg:text-base text-sm">
                <span className="text-gray-500">
                  Available: {(rootStorage.available / 1024 ** 3).toFixed(2)}{" "}
                  GiB
                </span>
              </div>
            </>
          ) : (
            <p className="text-gray-500 text-sm lg:text-base">
              Storage information unavailable.
            </p>
          )}
        </div>

        <div className="rounded-xl border-3 border-gray-950 bg-white p-5 shadow-lg cursor-pointer">
          <h2 className="text-lg md:text-2xl font-semibold mb-4 text-gray-800  ">
            Memory Info
          </h2>

          <p className="text-3xl font-bold text-[#ff5a5f] lg:text-5xl">
            {usedRAM.toFixed(2)} GiB
          </p>

          <p className="text-sm lg:text-base mt-1 text-gray-500">
            Used out of {totalRAM.toFixed(2)} GiB
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <div className="rounded-xl border-3  border-gray-950 bg-white p-5 shadow-lg">
          <h2 className="text-3xl lg:text-5xl mb-5 lg:mb-10 text-[#ff5a5f] font-semibold ">
            Website Monitor
          </h2>

          {websiteLoading && (
            <p className="text-red-600">Loading websites...</p>
          )}

          {websiteError && <p className="text-red-600">{websiteError}</p>}

          {!websiteLoading && !websiteError && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {websites.map((website, index) => (
                <div
                  key={website.id ?? index}
                  className="border-2 border-gray-900 hover:bg-[#f5f5f5f5] transition-all  rounded-lg p-4 cursor-pointer"
                  onClick={() => {
                    window.open(website.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-xl md:text-2xl lg:text-3xl text-gray-950">
                      {website.name ?? website.url}
                    </h3>
                    <span className="text-gray-950">
                      Status:{" "}
                      <span
                        className={
                          website.status === "Up"
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }
                      >
                        {website.status}
                      </span>
                    </span>
                  </div>

                  <p className="text-sm text-gray-400 mt-1">{website.url}</p>

                  <p className="text-gray-950">
                    Response time:{" "}
                    <span
                      className={`text-sm mt-2 ${
                        website.timeTakenToRespond > 200
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {website.timeTakenToRespond ?? "N/A"} ms
                    </span>
                  </p>
                </div>
              ))}

              {websites.length === 0 && (
                <p className="text-gray-500">No websites found.</p>
              )}
            </div>
          )}
        </div>

        <div className="rounded-xl border-3 border-gray-950 bg-white p-5 shadow-lg">
          <h2 className="text-3xl lg:text-5xl mb-5 lg:mb-10 text-[#ff5a5f] font-semibold ">
            Service Monitor
          </h2>

          {serviceLoading && (
            <p className="text-red-600">Loading services...</p>
          )}

          {serviceError && <p className="text-red-500">{serviceError}</p>}

          {!serviceLoading && !serviceError && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {services.map((service, index) => (
                <div
                  key={service.name ?? index}
                  className="hover:cursor-pointer hover:bg-[#f5f5f5] transition-all border-2 border-gray-950 rounded-lg p-4"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-xl md:text-2xl lg:text-3xl text-gray-950">
                      {service.service}
                    </h3>

                    <span
                      className={
                        service.status === "active"
                          ? "text-green-600 font-semibold text-lg lg:text-2xl"
                          : "text-red-600 font-semibold text-lg lg:text-2xl"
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
