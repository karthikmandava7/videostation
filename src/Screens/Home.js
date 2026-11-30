import Header from "../Components/Header";
import HomeBody from "../Components/HomeBody";
import Menu from "../Components/Menu";

const Home = () => {
  return (
    <div className="bg-black text-white h-screen">
      <Header />
      <div className="flex gap-5">
        <Menu />
        <HomeBody />
      </div>
    </div>
  );
};

export default Home;
