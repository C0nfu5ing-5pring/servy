"use client";

import { useState } from "react";
import Header from "../components/Header.jsx";
import Dashboard from "../components/Dashboard.jsx";

const Page = () => {
  const [lastChecked, setLastChecked] = useState(null);

  return (
    <div className="h-screen w-screen">
      <Header lastChecked={lastChecked} />
      <Dashboard onLastCheckedChange={setLastChecked} />
    </div>
  );
};

export default Page;
