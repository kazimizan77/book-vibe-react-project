import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-semibold transition ${
      isActive
        ? "text-green-500 border border-green-500"
        : "text-gray-700 hover:text-green-500"
    }`;

  const links = (
    <>
      <li>
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/books" className={navLinkClass}>
          Listed Books
        </NavLink>
      </li>
      <li>
        <NavLink to="/page-to-read" className={navLinkClass}>
          Pages to Read
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="bg-base-100">
      <div className="navbar container mx-auto px-4 py-4">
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {links}
            </ul>
          </div>

          <h2 className="text-3xl font-bold">Book Vibe</h2>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-3 px-1">{links}</ul>
        </div>

        <div className="navbar-end gap-3 hidden md:flex">
          <button className="btn bg-[#23BE0A] text-white border-none hover:bg-[#1fa709]">
            Sign In
          </button>
          <button className="btn bg-[#59C6D2] text-white border-none hover:bg-[#4ab3bf]">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;