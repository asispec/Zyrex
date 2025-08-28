import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import img8 from "../../assets/Market Trend Cell.svg";
import img9 from "../../assets/MIni Chart.svg";
import img10 from "../../assets/Market Trend Cell (1).svg";
import img11 from "../../assets/MIni Chart (1).svg";
import img12 from "../../assets/T.svg";
import img13 from "../../assets/R.svg";
import img14 from "../../assets/Market Trend Cell (2).svg";
import "../One.css";
function Section3({ marketRef }) {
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
    </div>
  );
}

export default Section3;
