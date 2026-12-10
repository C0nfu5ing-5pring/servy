import SystemInformation from "./systemInformation";

const Dashboard = ({ onLastCheckedChange }) => {
  return (
    <div className="flex flex-col gap-10 p-5">
      <div className="p-3">
        <SystemInformation onLastCheckedChange={onLastCheckedChange} />
      </div>
    </div>
  );
};

export default Dashboard;
