import { FaArrowRightLong } from "react-icons/fa6";

const SectionHeader = ({ title }) => {
  return (
    <div className="flex items-center w-full">
      <span className="font-bold pl-3 border-l-4 border-red-700">{title}</span>
      <div className="flex-1 h-[0.5px] bg-black mx-5"></div>
      <a
        href="#"
        className=" hover:underline flex justify-center items-center gap-2 text-red-700"
      >
        View All
        <FaArrowRightLong />
      </a>
    </div>
  );
};

export default SectionHeader;
