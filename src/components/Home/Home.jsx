import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/heroImg.png";

const Home = () => {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
          <p className="mb-5">
            Welcome to Extreme Industries Limited, where you've reached the next
            level of innovation. We engineer the future by blending cutting-edge
            technology with daring style, crafting the groundbreaking gadgets
            and fashion-forward apparel that will define tomorrow. Explore our
            curated world and discover the extreme.
          </p>
          <Link to="/category">
            <button className="btn btn-primary">Get Started</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
