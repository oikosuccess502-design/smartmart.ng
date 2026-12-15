import React from 'react';
import '../Style/ForgetPasswordPage.css';
import { TbTruck } from 'react-icons/tb';
import { TbShieldCheck } from 'react-icons/tb';
import { TbLeaf } from 'react-icons/tb';
import { MdArrowBack } from 'react-icons/md';

const ForgotPasswordPage = () => {
  return (
    <section className="forgot_container">
      <article className="forgot_header">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width="250"
          alt="Supermart.ng"
        />
      </article>

      <article className="forgot_header_right_left">
        <article className="forgot_right">
          <div className="forgot_right_content">
            <h1>
              Shop Smart,
              <br />
              Live Better
            </h1>

            <p>
              Nigeria’s trusted online supermarket for
              <br />
              fresh produce, groceries and household
              <br />
              essentials - delivered to your
              <br />
              doorstep
            </p>

            <div className="forgot_features">
              <div className="forgot_feature">
                <TbTruck />
                <span>Delivery all across</span>
              </div>

              <div className="forgot_feature">
                <TbShieldCheck />
                <span>Secure & Reliable</span>
              </div>

              <div className="forgot_feature">
                <TbLeaf />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="forgot_left">
          <div className="forgot_form">
            <h2>Forget Password</h2>

            <p className="forgot_welcome">
              Enter your email to receive a reset code
            </p>

            <form>
              <div className="forgot_input_group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email address" />
              </div>

              <button type="submit" className="forgot_button">
                Send Code
              </button>

              <p className="forgot_login">
                Already have an account? <a href="/login">Log In</a>
              </p>
            </form>
          </div>
        </article>
      </article>
    </section>
  );
};

export default ForgotPasswordPage;
