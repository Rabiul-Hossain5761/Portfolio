import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="container mx-auto flex justify-between items-center p-5">
      <Link href="http://localhost:3000/">© 2026 Rabiul Hossain</Link>
      <div className="hidden md:block">
        <ul className="menu menu-horizontal px-1 text-white">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/skills">Skills</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
