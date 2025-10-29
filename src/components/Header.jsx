import Header1 from "./Headers/Header1";
import Header2 from "./Headers/Header2";

const Header = () => {
  return (
    <>
      <Header1 />
      <hr className="mt-1 mb-4 border-gray-800" />
      <Header2 />
    </>
  );
};

export default Header;
