import React from "react";
import "../Style/Market.css";
import img from "../assets/Annotation 2025-07-23 175214.png";

function Market() {
  return (
    <div className="market">
      <h1 className="market-h1">Markets Overview</h1>
      <section className="market-section">
        <div className="market-card">
          <span className="card">
            <p className="card-p">
              Fear <b style={{ color: "#FFC107" }}>&</b> Greed
            </p>
            <img src={img} alt="Fear & Greed" />
            <div className="p-group">
              <p>0 Extreme Fear</p>
              <p>25 Fear</p>
              <p>50 Neutral</p>
              <p>75 Greed</p>
              <p>100 Extreme Greed</p>
            </div>
          </span>
          div.card-
        </div>
      </section>
    </div>
  );
}

export default Market;
