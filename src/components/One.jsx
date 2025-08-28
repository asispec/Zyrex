import React, { useState, useEffect, useRef, useReducer } from "react";
import "./One.css";
import img from "../assets/LOGO (1).svg";
import img23 from "../assets/search-normal.svg";
import img24 from "../assets/Frame 1890164001 (1).svg";
import img25 from "../assets/empty-wallet.svg";
import img26 from "../assets/Frame 1890164269.svg";
import img27 from "../assets/Ellipse 432.svg";

import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./Part 1/Navbar.jsx";
import Section1 from "./Part 1/Section1.jsx";
import Section2 from "./Part 1/Section2.jsx";
import Section3 from "./Part 1/Section3.jsx";
import Section4 from "./Part 1/Section4.jsx";
import Section5 from "./Part 1/Section5.jsx";
import Footer from "./Part 1/Footer.jsx";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

function One() {
  const [father, setFather] = useState(false);
  const [hide, setHide] = useState(false);
  const [sign, setSign] = useState(false);
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);
  const [hand, setHand] = useState("");
  const inp = useRef(null);
  const marketRef = useRef(null);
  const supportRef = useRef(null);
  const commentRef = useRef(null);
  const questionRef = useRef(null);
  const valueRef = useRef(null);
  const [inputValue, setInputValue] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const words = ["Safe", "Fast", "Stable", "Reliable"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [error1, setError1] = useState("");
  const [error2, setError2] = useState("");

  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 500,
      once: true,
    });
  }, []);

  return (
    <>
      <div
        className="father"
        style={{
          display: father ? "none" : "inline-block",
        }}
      >
        <Navbar
          supportRef={supportRef}
          marketRef={marketRef}
          commentRef={commentRef}
          questionRef={questionRef}
          setSign={setSign}
          sign={sign}
          error1={error1}
          setError1={setError1}
          error2={error2}
          setError2={setError2}
          valueRef={valueRef}
          hand={hand}
          setHand={setHand}
          hide={hide}
          setHide={setHide}
          inp={inp}
          inputValue={inputValue}
          inputValue2={inputValue2}
          setInputValue2={setInputValue2}
          father={father}
          setFather={setFather}
          setInputValue={setInputValue}
        />
        <Section1
          words={words}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
        <Section2 supportRef={supportRef} />
        <Section3 marketRef={marketRef} />
        <Section4 commentRef={commentRef} />
        <Section5
          questionRef={questionRef}
          open={open}
          setOpen={setOpen}
          open1={open1}
          setOpen1={setOpen1}
          open2={open2}
          setOpen2={setOpen2}
          open3={open3}
          setOpen3={setOpen3}
          open4={open4}
          setOpen4={setOpen4}
        />
        <Footer /> 
      </div>
      <div
        className="mother"
        style={{
          display: father ? "inline" : "none",
        }}
      >
        <nav className="nav">
          <div>
            <img src={img} alt="" />
            <ol>
              <NavLink
                className={({ isActive }) => (isActive ? "li active" : "li")}
                to={"Market"}
              >
                Market
              </NavLink>
              <NavLink
                className={({ isActive }) => (isActive ? "li active" : "li")}
                to={"Spot"}
              >
                Spot
              </NavLink>
              <NavLink
                className={({ isActive }) => (isActive ? "li active" : "li")}
                to={"Support"}
              >
                Support
              </NavLink>
              <NavLink
                className={({ isActive }) => (isActive ? "li active" : "li")}
                to={"Blog"}
              >
                Blog
              </NavLink>
            </ol>
          </div>
          <div>
            <img src={img23} alt="" />
            <img src={img24} alt="" />
            <img src={img25} alt="" />
            <img src={img26} alt="" />
            <Link className="button" to={"/Dashboard"}>
              <img src={img27} alt="" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

export default One;
