import "./Hero.css";
import headphones from "../../assets/headphones.png";

function Hero() {
  return (
    <div className="hero">
  <div className="textContainer">
    <h1>100 Thousand Songs, ad-free</h1>
    <h1>Over thousands podcast episodes</h1>
  </div>

  <img
    className="image"
    src={headphones}
    alt="headphones"
  />
</div>
  );
}

export default Hero;