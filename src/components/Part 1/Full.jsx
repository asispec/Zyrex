import React, { useState, useEffect, useRef } from "react";
import "./Full.css";
import img from "../../assets/LOGO (1).svg";
import img1 from "../../assets/search-normal.svg";
import img2 from "../../assets/Frame 1890164001 (1).svg";
import img3 from "../../assets/Vector (3).svg";
import img4 from "../../assets/Illustration.svg";
import img5 from "../../assets/Illustration (1).svg";
import img6 from "../../assets/Illustration (2).svg";
import img7 from "../../assets/Social Media Icon Wrapper.svg";
import img8 from "../../assets/Market Trend Cell.svg";
import img9 from "../../assets/MIni Chart.svg";
import img10 from "../../assets/Market Trend Cell (1).svg";
import img11 from "../../assets/MIni Chart (1).svg";
import img12 from "../../assets/T.svg";
import img13 from "../../assets/R.svg";
import img14 from "../../assets/Market Trend Cell (2).svg";
import img15 from "../../assets/Coments.svg";
import img16 from "../../assets/Vector (6).svg";
import img17 from "../../assets/Social Icons.svg";
import img18 from "../../assets/Vector (7).svg";
import img19 from "../../assets/Vector (8).svg";
import img20 from "../../assets/Vector (9).svg";
import img21 from "../../assets/Vector (10).svg";
import img22 from "../../assets/Vector (11).svg";
import img23 from "../../assets/search-normal.svg";
import img24 from "../../assets/Frame 1890164001 (1).svg";
import img25 from "../../assets/empty-wallet.svg";
import img26 from "../../assets/Frame 1890164269.svg";
import img27 from "../../assets/Ellipse 432.svg";

import AOS from "aos";
import "aos/dist/aos.css";
function New() {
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
  const [userId, setUserId] = useState(false);
  const [error1, setError1] = useState("");
  const [error2, setError2] = useState("");

  const handleMove = () => {
    if (inputValue.trim().length === 0 || inputValue2.trim().length === 0) {
      if (inputValue.trim().length === 0) {
        setError1("Fill the fields");
      } else {
        setError1("");
      }

      if (inputValue2.trim().length === 0) {
        setError2("Fill the fields");
      } else {
        setError2("");
      }
    } else if (inputValue.length < 16) {
      setError1("Username must be exactly 16 characters");
      setError2("");
    } else if (inputValue.length > 16 || inputValue2.length > 8) {
      if (inputValue.length > 16) {
        setError1("You can't fill more than 16 characters in username");
      } else {
        setError1("");
      }

      if (inputValue2.length > 8) {
        setError2("You can't fill more than 8 characters in password");
      } else {
        setError2("");
      }
    } else {
      setError1("");
      setError2("");
      setFather(!father);
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 700);

    return () => clearInterval(interval);
  }, [words.length]);
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleSupport = () => {
    supportRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleMarket = () => {
    marketRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleComment = () => {
    commentRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuestion = () => {
    questionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const input2 = (e) => {
    setInputValue2(e.target.value);
  };

  const input = (e) => {
    setInputValue(valueRef.current.value);
    const cart = e.target.value;
    setHand(cart);
    if (cart.length === 16) {
      inp.current.focus();
    }
  };

  useEffect(() => {
    if (sign) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => (document.body.style.overflow = "hidden");
  }, [
    sign,
    open,
    open1,
    open2,
    open3,
    open4,
    handleSupport,
    handleMarket,
    inp,
    hand,
  ]);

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
        <nav data-aos="fade-down">
          <div className="nav-d1">
            <img src={img} alt="" />
            <ul>
              <li onClick={handleSupport}>Support</li>
              <li onClick={handleMarket}>Market</li>
              <li onClick={handleComment}>Comment</li>
              <li onClick={handleQuestion}>Question</li>
            </ul>
          </div>
          <div className="nav-d2">
            <img src={img1} alt="" />
            <img src={img2} alt="" />
            <button className="signUp" onClick={() => setSign(!sign)}>
              Sign up
            </button>
            <button className="logIn">Log in</button>
          </div>
        </nav>

        {sign && (
          <div
            className="modal-overlay"
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
          >
            <div
              className="modal-backdrop"
              onClick={() => setSign(false)}
              style={{
                position: "absolute",
                inset: 0,
                cursor: "pointer",
              }}
            ></div>

            <div
              className="modal-box"
              style={{
                backgroundColor: "rgba(28, 28, 28, 1)",
                padding: "2rem",
                borderRadius: "1rem",
                zIndex: 1001,
                width: "100%",
                maxWidth: "500px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                position: "relative",
              }}
            >
              <h2
                className="modal-title"
                style={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1rem",
                  color: "rgba(255, 193, 7, 1)",
                }}
              >
                Sign Up
              </h2>

              <form
                onSubmit={handleSubmit}
                className="sign-in-form"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <input
                  type="text"
                  placeholder="Username"
                  className="form-input"
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #ccc",
                    fontSize: "1rem",
                  }}
                  ref={valueRef}
                  value={hand}
                  onChange={input}
                />
                {error1 && <p style={{ color: "red" }}>{error1}</p>}
                <input
                  type={hide ? "text" : "password"}
                  placeholder="Password "
                  className="form-input"
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #ccc",
                    fontSize: "1rem",
                  }}
                  ref={inp}
                  onChange={input2}
                />
                {error2 && <p style={{ color: "red" }}>{error2}</p>}

                <button
                  style={{
                    backgroundColor: "rgba(255, 193, 7, 1)",
                    color: "#fff",
                    padding: "0.75rem",
                    fontWeight: "bold",
                    border: "none",
                    color: "black",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                  }}
                  className="hide-button"
                  onClick={() => setHide(!hide)}
                >
                  {hide ? "hide" : "show"}
                </button>
                <button
                  onClick={handleMove}
                  type="submit"
                  className="submit-button"
                  style={{
                    backgroundColor: "rgba(255, 193, 7, 1)",
                    color: "#fff",
                    padding: "0.75rem",
                    fontWeight: "bold",
                    border: "none",
                    color: "black",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                  }}
                >
                  {inputValue.length > 16 || inputValue2.length > 8
                    ? "Please Fill All Fields"
                    : "Sign Up"}
                </button>
              </form>
            </div>
          </div>
        )}
        <section className="s1">
          <div className="s1-d1" data-aos="fade-up">
            <h1>
              Trade, Invest, and Build Your{" "}
              <p style={{ color: "rgba(255, 193, 7, 1)", display: "inline" }}>
                Future!
              </p>
            </h1>
            <ol>
              {words.map((word, index) => (
                <p
                  key={index}
                  style={{
                    color: activeIndex === index ? "#fff" : "#555",
                    fontSize: "24px",
                    transition: "color 0.3s ease-in-out",
                    opacity: activeIndex === index ? 1 : 0.3,
                  }}
                >
                  {word}
                </p>
              ))}
            </ol>
            <div className="divTrade">
              <button className="startTrading">Start Trading</button>
            </div>
          </div>
          <div className="img">
            <img className="img3" src={img3} alt="" data-aos="fade-up" />
          </div>
        </section>
        <section className="s2">
          <div className="s2-d1" data-aos="fade-down">
            <span>
              <h1>150</h1>
              <p>Countries Covered</p>
            </span>
            <span>
              <h1>30M</h1>
              <p>Global Investors</p>
            </span>
            <span>
              <h1>700+</h1>
              <p>Coins</p>
            </span>
            <span style={{ border: "none" }}>
              <h1>$1.54B</h1>
              <p>24h Trading Volume</p>
            </span>
          </div>
          <div ref={supportRef} className="s2-d2">
            <h4 data-aos="fade-right" style={{ color: "white" }}>
              <p style={{ display: "inline", color: "rgba(255, 193, 7, 1)" }}>
                Powering
              </p>{" "}
              Your Crypto Journey
            </h4>
            <div className="s2-d2-d1">
              <div className="container">
                <span data-aos="fade-up-right" className="card">
                  <img
                    src={img4}
                    alt=""
                    style={{ width: "328px", height: "344px" }}
                  />
                  <h5 style={{ color: "white" }}>
                    <b
                      style={{
                        display: "inline",
                        color: "rgba(255, 193, 7, 1)",
                      }}
                    >
                      Gain Valuable
                    </b>{" "}
                    Insight
                  </h5>
                  <p>
                    Unlock data-driven insights to make smarter crypto
                    decisions.
                  </p>
                </span>
                <span data-aos="fade-up" className="card">
                  <img src={img5} alt="" />
                  <h5 style={{ color: "white" }}>
                    <b
                      style={{
                        display: "inline",
                        color: "rgba(255, 193, 7, 1)",
                      }}
                    >
                      Quick
                    </b>{" "}
                    Transactions
                  </h5>
                  <p>
                    Send and receive crypto instantly with lightning-fast
                    transaction speeds.
                  </p>
                </span>
                <span data-aos="fade-up-left" className="card">
                  <img src={img6} alt="" />
                  <h5 style={{ color: "white" }}>
                    <b
                      style={{
                        display: "inline",
                        color: "rgba(255, 193, 7, 1)",
                      }}
                    >
                      Financial
                    </b>{" "}
                    Overview
                  </h5>
                  <p>
                    Get a clear, comprehensive view of your crypto portfolio and
                    finances.
                  </p>
                </span>
              </div>
              <span data-aos="zoom-in-down" className="mini-card">
                <article>
                  <h2 style={{ color: "white" }}>
                    <b
                      style={{
                        display: "inline",
                        color: "rgba(255, 193, 7, 1)",
                      }}
                    >
                      Trusted
                    </b>{" "}
                    exchange platform
                  </h2>
                  <p>
                    Empowering you to streamline your crypto transactions
                    effortlessly while keeping you ahead in the ever-evolving
                    decentralized finance ecosystem. Join a network of
                    forward-thinkers who trust our secure and innovative
                    solutions to navigate the world of digital assets with
                    confidence and ease
                  </p>
                </article>
                <img src={img7} alt="" />
              </span>
            </div>
          </div>
        </section>
        <section ref={marketRef} className="marketTrend">
          <h1
            data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0"
            style={{ color: "white" }}
          >
            <b style={{ display: "inline", color: "rgba(255, 193, 7, 1)" }}>
              Market
            </b>{" "}
            Trend
          </h1>
          <table data-aos="zoom-in-up">
            <thead>
              <tr>
                <th>
                  <p>#</p>
                </th>
                <th>
                  <p>Name</p>
                </th>
                <th>
                  <p>Price</p>
                </th>
                <th>
                  <p>24h Changes</p>
                </th>
                <th>
                  <p>Chart</p>
                </th>
                <th>
                  <p>Action</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="tr" data-aos="zoom-in">
                <td>
                  <p className="id">1</p>
                </td>
                <td>
                  <img src={img8} alt="" className="Name" />
                </td>
                <td>
                  <p className="Price">$94,456.987</p>
                </td>
                <td>
                  <p
                    className="Changes"
                    style={{ color: "rgba(76, 175, 80, 1)" }}
                  >
                    +16.5
                  </p>
                </td>
                <td>
                  <img src={img9} alt="" className="Chart" />
                </td>
                <td>
                  <button className="Action">Trade</button>
                </td>
              </tr>
              <tr className="tr" data-aos="zoom-in">
                <td>
                  <p className="id">2</p>
                </td>
                <td>
                  <img src={img10} alt="" className="Name" />
                </td>
                <td>
                  <p className="Price">$50,632.964</p>
                </td>
                <td>
                  <p
                    className="Changes"
                    style={{ color: "rgba(211, 47, 47, 1)" }}
                  >
                    -10.8
                  </p>
                </td>
                <td>
                  <img src={img11} alt="" className="Chart" />
                </td>
                <td>
                  <button className="Action">Trade</button>
                </td>
              </tr>
              <tr className="tr" data-aos="zoom-in">
                <td>
                  <p className="id">3</p>
                </td>
                <td>
                  <img src={img12} alt="" className="Name" />
                </td>
                <td>
                  <p className="Price">$15,896.123</p>
                </td>
                <td>
                  <p
                    className="Changes"
                    style={{ color: "rgba(211, 47, 47, 1)" }}
                  >
                    -5.8
                  </p>
                </td>
                <td>
                  <img src={img11} alt="" className="Chart" />
                </td>
                <td>
                  <button className="Action">Trade</button>
                </td>
              </tr>
              <tr className="tr" data-aos="zoom-in">
                <td>
                  <p className="id">4</p>
                </td>
                <td>
                  <img src={img13} alt="" className="Name" />
                </td>
                <td>
                  <p className="Price">$5,548.621</p>
                </td>
                <td>
                  <p
                    className="Changes"
                    style={{ color: "rgba(76, 175, 80, 1)" }}
                  >
                    +14.6
                  </p>
                </td>
                <td>
                  <img src={img9} alt="" className="Chart" />
                </td>
                <td>
                  <button className="Action">Trade</button>
                </td>
              </tr>
              <tr className="tr" data-aos="zoom-in">
                <td>
                  <p className="id">5</p>
                </td>
                <td>
                  <img src={img14} alt="" className="Name" />
                </td>
                <td>
                  <p className="Price">$15,548.621</p>
                </td>
                <td>
                  <p
                    className="Changes"
                    style={{ color: "rgba(76, 175, 80, 1)" }}
                  >
                    +14.6
                  </p>
                </td>
                <td>
                  <img src={img11} alt="" className="Chart" />
                </td>
                <td>
                  <button className="Action">Trade</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
        <img
          ref={commentRef}
          src={img15}
          alt=""
          className="section-img"
          data-aos="zoom-out-down"
        />
        <section className="question" ref={questionRef}>
          <h1 data-aos="fade-right" style={{ color: "white" }}>
            Frequently Asked{" "}
            <b style={{ display: "inline", color: "rgba(255, 193, 7, 1)" }}>
              Questions
            </b>
          </h1>
          <div className="Q-d1">
            <div
              data-aos="fade-left"
              className="Q-d2"
              style={{ alignItems: "end" }}
            >
              <div style={{ width: "80%" }}>
                <span>
                  <h3>How does Zyrix work?</h3>
                  <button onClick={() => setOpen(!open)}>
                    <img src={!open ? img16 : img22} alt="" />
                  </button>
                </span>
                {open && (
                  <span
                    style={{
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "Poppins",
                        fontWeight: "400",
                        fontSize: "14px",
                        lineHeight: "120%",
                        letterSpacing: "0",
                        color: "rgba(189, 189, 189, 1)",
                      }}
                    >
                      Zyrix offers a variety of trading and investment options
                      that allow you to buy and sell crypto with as little as
                      $1. With products like zero-fee conversion, spot trading,
                      margin trading, and futures trading, you can try out
                      different strategies and build your skills on Zyrix
                      without worrying about entry costs.
                    </p>
                  </span>
                )}
              </div>
            </div>
            <div
              data-aos="fade-right"
              className="Q-d2"
              style={{ alignItems: "start" }}
            >
              <div style={{ width: "80%" }}>
                <span>
                  <h3>Can I start trading with just $1?</h3>
                  <button onClick={() => setOpen1(!open1)}>
                    <img src={!open1 ? img16 : img22} alt="" />{" "}
                  </button>
                </span>
                {open1 && (
                  <span
                    style={{
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <p
                      style={{
                        width: "100%",
                        height: "auto",
                        fontFamily: "Poppins",
                        fontWeight: "400",
                        lineHeight: "120%",
                        fontSize: "14px",
                        letterSpacing: "0",
                        color: "rgba(189, 189, 189, 1)",
                      }}
                    >
                      Zyrix offers a variety of trading and investment options
                      that allow you to buy and sell crypto with as little as
                      $1. With products like zero-fee conversion, spot trading,
                      margin trading, and futures trading, you can try out
                      different strategies and build your skills on Zyrix
                      without worrying about entry costs.
                    </p>
                  </span>
                )}
              </div>
            </div>
            <div
              data-aos="fade-left"
              className="Q-d2"
              style={{ alignItems: "end" }}
            >
              <div style={{ width: "80%" }}>
                <span>
                  <h3>How can I buy coin?</h3>
                  <button onClick={() => setOpen2(!open2)}>
                    <img src={!open2 ? img16 : img22} alt="" />{" "}
                  </button>
                </span>
                {open2 && (
                  <span
                    style={{
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <p
                      style={{
                        width: "100%",
                        height: "auto",
                        fontFamily: "Poppins",
                        fontWeight: "400",
                        lineHeight: "120%",
                        fontSize: "14px",
                        letterSpacing: "0",
                        color: "rgba(189, 189, 189, 1)",
                      }}
                    >
                      Zyrix offers a variety of trading and investment options
                      that allow you to buy and sell crypto with as little as
                      $1. With products like zero-fee conversion, spot trading,
                      margin trading, and futures trading, you can try out
                      different strategies and build your skills on Zyrix
                      without worrying about entry costs.
                    </p>
                  </span>
                )}
              </div>
            </div>
            <div
              data-aos="fade-right"
              className="Q-d2"
              style={{ alignItems: "start" }}
            >
              <div style={{ width: "80%" }}>
                <span>
                  <h3>How can I contact Zyrix support?</h3>
                  <button onClick={() => setOpen3(!open3)}>
                    <img src={!open3 ? img16 : img22} alt="" />{" "}
                  </button>
                </span>
                {open3 && (
                  <span
                    style={{
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <p
                      style={{
                        width: "100%",
                        height: "auto",
                        fontFamily: "Poppins",
                        fontWeight: "400",
                        lineHeight: "120%",
                        fontSize: "14px",
                        letterSpacing: "0",
                        color: "rgba(189, 189, 189, 1)",
                      }}
                    >
                      Zyrix offers a variety of trading and investment options
                      that allow you to buy and sell crypto with as little as
                      $1. With products like zero-fee conversion, spot trading,
                      margin trading, and futures trading, you can try out
                      different strategies and build your skills on Zyrix
                      without worrying about entry costs.
                    </p>
                  </span>
                )}
              </div>
            </div>
            <div
              data-aos="fade-left"
              className="Q-d2"
              style={{ alignItems: "end" }}
            >
              <div style={{ width: "80%" }}>
                <span>
                  <h3>How to track cryptocurrency prices?</h3>
                  <button onClick={() => setOpen4(!open4)}>
                    <img src={!open4 ? img16 : img22} alt="" />{" "}
                  </button>
                </span>
                {open4 && (
                  <span
                    style={{
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <p
                      style={{
                        width: "100%",
                        height: "auto",
                        fontFamily: "Poppins",
                        fontWeight: "400",
                        lineHeight: "120%",
                        fontSize: "14px",
                        letterSpacing: "0",
                        color: "rgba(189, 189, 189, 1)",
                      }}
                    >
                      Zyrix offers a variety of trading and investment options
                      that allow you to buy and sell crypto with as little as
                      $1. With products like zero-fee conversion, spot trading,
                      margin trading, and futures trading, you can try out
                      different strategies and build your skills on Zyrix
                      without worrying about entry costs.
                    </p>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <nav data-aos="fade-down">
            <img src={img} alt="" />
            <span>
              <img src={img17} alt="" />
              <img src={img18} alt="" />
              <img src={img19} alt="" />
              <img src={img20} alt="" />
              <img src={img21} alt="" />
            </span>
          </nav>
          <main>
            <div>
              <span data-aos="fade-down-right">
                <h3>Services</h3>
                <ul>
                  <li>Exchange</li>
                  <li>Spot</li>
                  <li>P2P Trading</li>
                  <li>Securities Trading</li>
                </ul>
              </span>
              <span data-aos="fade-down">
                <h3>Product</h3>
                <ul>
                  <li>Mobile App</li>
                  <li>Lending Pro</li>
                  <li>Reporting APP</li>
                </ul>
              </span>
              <span data-aos="fade-down">
                <h3>Company</h3>
                <ul>
                  <li>About</li>
                  <li>Affiliates</li>
                  <li>Careers</li>
                  <li>Announcement</li>
                </ul>
              </span>
              <span data-aos="fade-down-left">
                <h3>Support</h3>
                <ul>
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Status</li>
                  <li>Learn</li>
                </ul>
              </span>
            </div>
          </main>
          <div className="last">
            Copy Right 2013-2025 Zyrix lnc. All Rights Reserved.
          </div>
        </footer>
      </div>
      <div
        className="mother"
        style={{
          display: father ? "inline" : "none",
        }}
      >
        <div className="column">
          <nav className="nav">
            <div>
              <img src={img} alt="" />
              <ol>
                <li>Market</li>
                <li>Spot</li>
                <li>Support</li>
                <li>Blog</li>
                <li>Dashboard</li>
              </ol>
            </div>
            <div>
              <img src={img23} alt="" />
              <img src={img24} alt="" />
              <img src={img25} alt="" />
              <img src={img26} alt="" />
              <button onClick={() => setUserId(!userId)}>
                <img src={img27} alt="" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

export default New;