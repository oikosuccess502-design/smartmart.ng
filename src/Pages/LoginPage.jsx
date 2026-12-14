import React from 'react';
import '../Style/LoginPage.css';
import { TbTruck } from 'react-icons/tb';
import { TbShieldCheck } from 'react-icons/tb';
import { TbLeaf } from 'react-icons/tb';
import { MdArrowBack } from 'react-icons/md';
import { MdVisibility } from 'react-icons/md';

const LoginPage = () => {
  return (
    <section className="login_container">
      <article className="login_upper_text">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width={270}
          alt=""
        />
      </article>

      <div className="login_holder_right_left">
        <article className="login_right">
          <div className="login_write_up_holder">
            <h1>Shop Smart,</h1>
            <h1>Live Better</h1>
            <p>
              Nigeria's trusted online supermarket for <br />
              fresh product,groceries and household
              <br />
              essentials-delivered to your <br />
              doorstep
            </p>
            <div className="login_icon_holder">
              <div className="login_icon_box">
                <TbTruck className="truck_icon" />
                <span>Delivery all across</span>
              </div>

              <div className="login_icon_box">
                <TbShieldCheck className="truck_icon" />
                <span>Secure & Reliable</span>
              </div>

              <div className="login_icon_box">
                <TbLeaf className="truck_icon" />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="login_left">
          <div className="login_left_holder">
            <div className="arrow_text">
              <div className="arrow_text_holder">
                <MdArrowBack />
                <p>Back To Home </p>
              </div>
            </div>

            <div className="login_heading">
              <h2>Log In</h2>
              <p>Welcome back! Please enter your credentials</p>
            </div>

            <div className="email">
              <label>Email</label>
              <input type="email" placeholder="Enter your email address" />
            </div>

            <div className="password">
              <label>Password</label>
              <div className="password_input">
                <input type="password" placeholder="Enter a password" />
                <MdVisibility className="visible_icon" />
              </div>
            </div>

            <div className="forget_password">
              <div className="remember_me">
                <input type="checkbox" />
                <span>Remember me</span>
              </div>

              <p>Forgot Password?</p>
            </div>

            <button className="login_button">Log in</button>

            <div className="sign_up">
              <p>
                New to this platform? <span>Sign Up</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default LoginPage;
