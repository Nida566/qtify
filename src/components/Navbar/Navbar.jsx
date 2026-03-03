import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import Button from "../Button/Button";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">
        <Logo />
      </Link>

      <Search placeholder="Search a song of your choice" />

      <Button>Give Feedback</Button>
    </nav>
  );
}

export default Navbar;