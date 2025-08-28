import React, { useEffect } from "react";
import img16 from "../../assets/Vector (6).svg";
import img22 from "../../assets/Vector (11).svg";
import AOS from "aos";
import "aos/dist/aos.css";
import "../One.css";

function Section5({
  questionRef,
  open,
  open1,
  open2,
  open3,
  open4,
  setOpen,
  setOpen1,
  setOpen2,
  setOpen3,
  setOpen4,
}) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 1000,
      once: false,
      mirror: true,
    });
  }, []);
  return (
    <div>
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
                    that allow you to buy and sell crypto with as little as $1.
                    With products like zero-fee conversion, spot trading, margin
                    trading, and futures trading, you can try out different
                    strategies and build your skills on Zyrix without worrying
                    about entry costs.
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
                    that allow you to buy and sell crypto with as little as $1.
                    With products like zero-fee conversion, spot trading, margin
                    trading, and futures trading, you can try out different
                    strategies and build your skills on Zyrix without worrying
                    about entry costs.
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
                    that allow you to buy and sell crypto with as little as $1.
                    With products like zero-fee conversion, spot trading, margin
                    trading, and futures trading, you can try out different
                    strategies and build your skills on Zyrix without worrying
                    about entry costs.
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
                    that allow you to buy and sell crypto with as little as $1.
                    With products like zero-fee conversion, spot trading, margin
                    trading, and futures trading, you can try out different
                    strategies and build your skills on Zyrix without worrying
                    about entry costs.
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
                    that allow you to buy and sell crypto with as little as $1.
                    With products like zero-fee conversion, spot trading, margin
                    trading, and futures trading, you can try out different
                    strategies and build your skills on Zyrix without worrying
                    about entry costs.
                  </p>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Section5;
