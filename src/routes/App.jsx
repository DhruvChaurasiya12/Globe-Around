import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function App() {
  const fetchStatus = useSelector((store) => store.fetchStatus);

  return (
    <div className="bg-linear-to-br from-[#f9fafb] via-[#eef2ff] to-[#e8f0fe] min-h-screen">
      {/* Responsive container margins */}
      <div className="mx-4 sm:mx-8 md:mx-16 lg:mx-36">
        <Header />
        <Outlet />
        <hr className="my-6 border-gray-300" />
        <Footer />
      </div>
    </div>
  );
}

export default App;
