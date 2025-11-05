const Header = ({ text }) => {
  return (
    <>
      <div className="text-[22px] bg-green-400 m-10 p-10 font-serif">
        {text}
      </div>

      <Logo text="Ini adalah Logo dari Header" />
      <Generations text="Ini adalah komponen Generations" />
    </>
  );
};

export default Header;

import Logo from "./Logo";
import Generations from "./Generations";
