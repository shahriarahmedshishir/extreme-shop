import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../Context/AuthContext";
import Logo from "../../assets/Logo.png";

const Navbar = () => {
  const { user, isAdmin, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("admin");

    signOutUser();

    window.location.href = "/";
  };
  return (
    <div className="navbar bg-primary shadow-sm h-18">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/">
                <a>Home</a>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <a>Contact</a>
              </Link>
            </li>
          </ul>
        </div>
        <div className="logo">
          <img className="h-14" src={Logo} alt="" srcset="" />
        </div>
        <a className="btn btn-ghost text-xl">Exteme Shop</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/">
              <a>Home</a>
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <a>Contact</a>
            </Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <>
            {isAdmin ? (
              <>
                <Link to="/addproduct">
                  <div className="btn">Add Product</div>
                </Link>
                <Link to="/orders">
                  <div className="btn ml-2">Orders</div>
                </Link>
              </>
            ) : null}

            <div onClick={handleSignOut} className="btn btn-neutral ml-2">
              Log Out
            </div>
          </>
        ) : (
          <>
            <Link to="/register">
              <div className="underline">Register</div>
            </Link>
            <Link to="/login">
              <div className="btn ml-2">Login</div>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
