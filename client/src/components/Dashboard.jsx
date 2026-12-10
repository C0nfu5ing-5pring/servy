import SystemInformation from "./systemInformation";

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-10 p-5">
      <div className="p-3">
        <SystemInformation />
      </div>
    </div>
  );
};

export default Dashboard;
