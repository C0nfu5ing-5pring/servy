const Header = ({ lastChecked }) => {
  const formated = lastChecked
    ? new Date(lastChecked).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "wait...";

  return (
    <div className="h-20 md:h-21 w-full p-5 bg-gray-900 flex justify-between items-center">
      <div>
        <h1 className="text-5xl md:text-6xl">Servy</h1>
      </div>
      <div>
        <h1>Last updated: {formated.toUpperCase()} IST</h1>
      </div>
    </div>
  );
};

export default Header;
