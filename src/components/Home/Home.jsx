import Search from "./Search";
import CardInfo from "./CardInfo";

const Home = ({ text }) => {
  return (
    <>
      <div className="text-[22px] bg-yellow-400 m-10 p-10 font-serif rounded-md">
        {text}
      </div>

      <Search text="Ini adalah komponen Search" />
      <CardInfo text="Ini adalah komponen Card Info" />
    </>
  );
};

export default Home;
