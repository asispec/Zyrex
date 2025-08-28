import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../One.css";
import img15 from "../../assets/Coments.svg";

function Section4({ commentRef }) {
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
      <img
        ref={commentRef}
        src={img15}
        alt=""
        className="section-img"
        data-aos="zoom-out-down"
      />
    </div>
  );
}

export default Section4;
