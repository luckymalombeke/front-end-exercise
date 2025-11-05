// App.jsx
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";

const App = () => {
  let hello = "Hello Welcome to our website";

  return (
    <>
      <div className="text-[25px] bg-blue-400 m-10 p-10 font-serif">
        {hello}
      </div>

      <Header text="Ini adalah komponen Header" />
      <Home text="Ini adalah komponen Home" />
      <Footer text="Ini adalah komponen Footer" />
    </>
  );
};

export default App;
