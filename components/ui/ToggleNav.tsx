"use client";

import Cross from "@/icons/Cross";
import NavIcon from "@/icons/NavIcon";
import React, { useState } from "react";
import Link from "next/link";
import Home from "@/icons/Home";
import Project from "@/icons/Project";
import About from "@/icons/About";

const ToggleNav = () => {
  const [open, setOpen] = useState(false);


  return (
    <div className="relative md:hidden">
      
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="p-1"
      >
        {open ? <Cross /> : <NavIcon />}
      </button>

      {open && (
        <ul className="absolute right-0 mt-4 w-44 z-50 flex flex-col gap-1 rounded-xl p-3 border border-white/10 bg-[#020617] shadow-lg backdrop-blur-md">

            <li>
              <Link
                href={"/"}
                onClick={() => setOpen(false)}
                 className="w-full px-3 py-2 flex gap-4 items-center rounded-md text-gray-200 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <Home/>
                <p>Home</p>
              </Link>
            </li>

            <li>
              <Link
                href={"/#projects"}
                onClick={() => setOpen(false)}
                className="w-full px-3 py-2 flex gap-4 items-center rounded-md text-gray-200 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <Project/>
                <p>Projects</p>
              </Link>
            </li>

            <li>
              <Link
                href={"/#about"}
                onClick={() => setOpen(false)}
                className="w-full px-3 py-2 flex gap-4 items-center rounded-md text-gray-200 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <About/>
                <p>About</p>
              </Link>
            </li>

        </ul>
      )}
    </div>
  );
};

export default ToggleNav;