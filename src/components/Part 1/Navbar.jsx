import React, { useEffect } from "react";
import "../One.css";
import AOS from "aos";
import "aos/dist/aos.css";
import img from "../../assets/LOGO (1).svg";
import img1 from "../../assets/search-normal.svg";
import img2 from "../../assets/Frame 1890164001 (1).svg";

function Navbar({
  marketRef,
  supportRef,
  commentRef,
  questionRef,
  sign,
  setSign,
  error1,
  error2,
  valueRef,
  hand,
  hide,
  inp,
  inputValue,
  inputValue2,
  setError1,
  setError2,
  setInputValue2,
  father,
  setFather,
  setHide,
  setInputValue,
  setHand,
}) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 1000,
      once: false,
      mirror: true,
    });
  }, []);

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

  const handleSubmit = (e) => {
    e.preventDefault();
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
    if (sign) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => (document.body.style.overflow = "hidden");
  }, [sign]);
  return (
    <div>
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
    </div>
  );
}

export default Navbar;
