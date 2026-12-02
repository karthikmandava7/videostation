import Header from "../Components/Header";
import Menu from "../Components/Menu";
import HomeBody from "../Components/HomeBody";

const Home = () => {
  return (
    <div className="bg-black text-white max-h-full">
      <Header />
      <div className="flex gap-2 mt-2">
        <Menu />
        <HomeBody/>
      </div>
    </div>
  );
};

export default Home;
