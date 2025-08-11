import { LOGO } from "../utils";

const Header = () => {
  return (
    <div className=" bg-gray-100 shadow-md ">
      <div className="flex items-center justify-between p-4 text-white">
        <img src={LOGO} className="w-20 h-20" />
        <div className="flex items-center space-x-4">
          <ul className="flex text-black gap-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact US</li>
            <li>Cart</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
