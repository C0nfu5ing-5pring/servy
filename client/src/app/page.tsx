import SystemInformation from "../components/systemInformation.jsx";
import Header from "../components/Header.jsx";
const page = () => {
  return (
    <>
      <div className="h-screen w-screen">
        <p>Dashboard</p>
        <SystemInformation />
        <Header />
      </div>
    </>
  );
};

export default page;
