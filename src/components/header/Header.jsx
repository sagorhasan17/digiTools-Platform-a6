import Hero from "../hero/Hero";
import NavBar from "./../navbar/NavBar";
const Header = ({ cardCount }) => {
  return (
    <>
      <NavBar cardCount={cardCount} />
      <Hero />
    </>
  );
};

export default Header;
