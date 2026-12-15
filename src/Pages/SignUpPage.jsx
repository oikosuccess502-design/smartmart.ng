import React from 'react';
import '../Style/SignUpPage.css';
import { TbTruck } from 'react-icons/tb';
import { TbShieldCheck } from 'react-icons/tb';
import { TbLeaf } from 'react-icons/tb';
import { MdArrowBack } from 'react-icons/md';
import { MdVisibility } from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';

const SignUpPage = () => {
  return (
    <section className="signup_container">
      <article className="signup_header">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width="250"
          alt="Supermart.ng"
        />
      </article>

      <article className="signup_header_right_left">
        <article className="signup_right">
          <div className="signup_right_content">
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

            <div className="signup_features">
              <div className="signup_feature">
                <TbTruck />
                <span>Delivery all across</span>
              </div>

              <div className="signup_feature">
                <TbShieldCheck />
                <span>Secure & Reliable</span>
              </div>

              <div className="signup_feature">
                <TbLeaf />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="signup_left">
          <div className="signup_form">
            <a href="/" className="signup_back">
              <MdArrowBack />
              <span>Back to Home</span>
            </a>

            <h2>Sign Up</h2>

            <p className="signup_welcome">Create an account to get started</p>

            <form>
              <div className="signup_input_group">
                <label>Name</label>
                <input type="text" placeholder="Enter your full name" />
              </div>

              <div className="signup_input_group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email address" />
              </div>

              <div className="signup_input_group">
                <label>Password</label>

                <div className="signup_password">
                  <input type="password" placeholder="Create a password" />
                  <MdVisibility className="signup_visibility" />
                </div>
              </div>

              <div className="signup_input_group">
                <label>Confirm Password</label>

                <div className="signup_password">
                  <input type="password" placeholder="Re-enter a password" />
                  <MdVisibility className="signup_visibility" />
                </div>
              </div>

              <button type="submit" className="signup_button">
                Create an account
              </button>

              <div className="signup_or">
                <span></span>
                <p>or</p>
                <span></span>
              </div>

              <div className="signup_social">
                <p>Register with</p>

                <div className="signup_social_icons">
                  <div className="signup_social_item">
                    <div className="signup_social_circle">
                      <FcGoogle />
                    </div>
                    <span>Google</span>
                  </div>

                  <div className="signup_social_item">
                    <div className="signup_social_circle">
                      <FaApple />
                    </div>
                    <span>Apple</span>
                  </div>

                  <div className="signup_social_item">
                    <div className="signup_social_circle">
                      <FaFacebookF />
                    </div>
                    <span>Facebook</span>
                  </div>
                </div>
              </div>

              <p className="signup_login">
                Already have an account? <a href="/login">Log In</a>
              </p>
            </form>
          </div>
        </article>
      </article>
    </section>
  );
};

export default SignUpPage;
