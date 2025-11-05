import Gen1 from "./gens/Gen1";
import Gen2 from "./gens/Gen2";
import Gen3 from "./gens/Gen3";
import Gen4 from "./gens/Gen4";

const Generations = ({ text }) => {
  return (
    <>
      <div className="text-[18px] bg-purple-400 p-5 m-5 font-serif rounded-md">
        {text}
      </div>

      <Gen1 text="Gen 1" />
      <Gen2 text="Gen 2" />
      <Gen3 text="Gen 3" />
      <Gen4 text="Gen 4" />
    </>
  );
};

export default Generations;
