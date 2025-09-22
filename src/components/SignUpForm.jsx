import React from "react";
import styled from "styled-components";
import HeroBg from "../assets/images/WatchHero.png"
import { LuMail, LuLockKeyhole, LuUser } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
const Login = () => {
    const nav = useNavigate()
  return (
    <SignupStyle>
      <form>
        <div className="heading">
          <h1>Sign Up</h1>
        </div>
        <div className="holder">
          <div>
            <p>let's get you ready in a few steps</p>
          </div>
        </div>
        <div className="holder">
            <div className="username">
            <input type="text" placeholder="Username" />
            <span>< LuUser/></span>
            </div>
        </div>
        <div className="holder">
          <div className="email">
            <input type="text" placeholder="Email" />
            <span>
              <LuMail />
            </span>
          </div>
          {/* <small>just text</small> */}
        </div>
        <div className="holder">
          <div className="password">
            <input type="password" placeholder="Password" />
            <span>
              <LuLockKeyhole />
            </span>
          </div>
          {/* <small>just text</small> */}
        </div>
        <div className="holder">
          <div className="holder">
            <div className="remember">
              <input type="checkbox" />
              <span>remember me</span>
            </div>
          </div>
        </div>
        <div className="holder">
          <div className="buttons">
            <button className="login" onClick={()=>nav("/Login")}>login</button>
            <button className="sign" onClick={()=>nav("/")}>sign up</button>
          </div>
        </div>
      </form>
    </SignupStyle>
  );
};

export default Login;

const SignupStyle = styled.div`
  width: 100%;
  min-width: max-content;
  height: 95vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem 0.5rem;
  box-sizing: border-box;
  font-family: "Helvetica", sans-serif;
  background: url(${HeroBg}), no-repeat, center ;

  form {
    background-color: #ffffff;
    width: 25%;
    height: 72%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem;
    box-sizing: border-box;
    border-radius: 1rem;

    .heading {
      /* background-color: #eee; */
      width: 100%;
      height: 5%;
      display: flex;
      align-items: center;
      justify-content: center;
      h1 {
        color: navy;
        margin: 0 0;
      }
    }
    p {
      margin: 0 0;
    }
    .holder {
      width: 90%;
      height: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      /* background-color: #ccc; */
    }

    input {
      width: 90%;
      height: 100%;
      border-radius: 0.5rem;
      border-style: none;
      outline: none;
      background-color: transparent;
      padding-inline-start: 0.5rem;
      box-sizing: border-box;
      font-size: 1rem;
    }
    ::placeholder {
      font-weight: 600;
      font-size: 0.9rem;
      font-family: "Helvetica", sans-serif;
    }
    .username, .email, .password {
      background-color: #ddd;
      width: 100%;
      height: 100%;
      border-radius: 0.5rem;
      display: flex;
      align-items: center;
      padding-inline-end: 0.5rem;
      box-sizing: border-box;
    }

    small {
      color: red;
    }
    .remember {
      width: 100%;
      height: max-content;
      display: flex;
      align-items: center;
      gap: 1rem;
      input[type="checkbox"] {
        width: 15px;
        height: 15px;
        margin: 0 0;
      }
    }
    .buttons {
      width: 100%;
      gap: 2rem;
      display: flex;
      align-items: center;
      button {
        width: 40%;
        max-height: 2.5rem;
        padding: 0.5rem 1rem;
        border-radius: 1rem;
        border-style: none;
        font-size: 1.1rem;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .login {
        background-color: navy;
        color: #fff;
      }
      .sign {
        background-color: #eee;
        color: navy;
      }
    }
  }
`;
