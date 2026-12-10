import Header from "../components/Header.jsx";
import Dashboard from "../components/Dashboard.jsx";
const page = () => {
  return (
    <>
      <div className="h-screen w-screen">
        <Header />
        <Dashboard />
      </div>
    </>
  );
};

export default page;
