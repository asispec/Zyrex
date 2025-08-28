import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../One.css";
import img3 from "../../assets/Vector (3).svg";

function Section1({ words, activeIndex, setActiveIndex }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 1000,
      once: false,
      mirror: true,
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 700);

    return () => clearInterval(interval);
  }, [words.length]);
  return (
    <div>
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
    </div>
  );
}

export default Section1;
