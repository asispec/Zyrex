import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../One.css";
import img from "../../assets/LOGO (1).svg";
import img17 from "../../assets/Social Icons.svg";
import img18 from "../../assets/Vector (7).svg";
import img19 from "../../assets/Vector (8).svg";
import img20 from "../../assets/Vector (9).svg";
import img21 from "../../assets/Vector (10).svg";

function Footer() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 500,
      once: true,
    });
  }, []);
  return (
    <div>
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
  );
}

export default Footer;
