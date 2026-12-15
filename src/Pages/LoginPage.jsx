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
      <article className="login_header">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width="250"
          alt="Supermart.ng"
        />
      </article>

      <article className="login_header_right_left">
        <article className="login_right">
          <div className="login_right_content">
            <h1>
              Shop Smart,
              <br />
              Live Better
            </h1>

            <p>
              Nigeria’s trusted online supermarket for<br/> fresh produce, groceries
              and household<br/> essentials - delivered to your <br/>doorstep
            </p>

            <div className="login_features">
              <div className="login_feature">
                <TbTruck />
                <span>Delivery all across</span>
              </div>

              <div className="login_feature">
                <TbShieldCheck />
                <span>Secure & Reliable</span>
              </div>

              <div className="login_feature">
                <TbLeaf />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="login_left">
          <div className="login_form">
            <a href="/" className="login_back">
              <MdArrowBack />
              <span>Back to Home</span>
            </a>

            <h2>Log In</h2>

            <p className="login_welcome">
              Welcome back! Please enter your credentials
            </p>

            <form>
              <div className="login_input_group">
                <label className='email'>Email</label>
                <input type="email"  placeholder="Enter your email address" />
              </div>

              <div className="login_input_group">
                <label className='password' >Password</label>
                <div className="login_password">
                  <input type="password"  placeholder="Enter a password" />
                  <MdVisibility  className='visi_icons'/>
                </div>
              </div>

              <div className="login_options">
                <label>
                  <input type="checkbox" />
                  Remember me
                </label>

                <a href="/forgot-password">Forget Password?</a>
              </div>

              <button type="submit" className="login_button">
                Log in
              </button>

              <p className="login_signup">
                New to this platform? <a href="/signup">Sign Up</a>
              </p>
            </form>
          </div>
        </article>
      </article>
    </section>
  );
};

export default LoginPage;
