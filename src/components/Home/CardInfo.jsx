import Evolution from "./Evolution";
import TypeEffect from "./TypeEffect";
import Logo from "./Logo";

const CardInfo = ({ text }) => {
  return (
    <>
      <div className="text-[18px] bg-teal-300 p-5 m-5 rounded-md font-serif">
        {text}
      </div>

      <Evolution text="Ini adalah komponen Evolution" />
      <TypeEffect text="Ini adalah komponen Type Effect" />
      <Logo text="Ini adalah komponen Logo dalam Card Info" />
    </>
  );
};

export default CardInfo;
