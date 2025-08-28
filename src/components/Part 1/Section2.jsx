import React, { useEffect } from "react";
import "../One.css";
import img4 from "../../assets/Illustration.svg";
import img5 from "../../assets/Illustration (1).svg";
import img6 from "../../assets/Illustration (2).svg";
import img7 from "../../assets/Social Media Icon Wrapper.svg";
import AOS from "aos";
import "aos/dist/aos.css";

function Section2({ supportRef }) {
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
                  Unlock data-driven insights to make smarter crypto decisions.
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
                  forward-thinkers who trust our secure and innovative solutions
                  to navigate the world of digital assets with confidence and
                  ease
                </p>
              </article>
              <img src={img7} alt="" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Section2;
