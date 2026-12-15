import React from 'react';
import '../Style/ResetPasswordPage.css';
import { TbTruck } from 'react-icons/tb';
import { TbShieldCheck } from 'react-icons/tb';
import { TbLeaf } from 'react-icons/tb';
import { MdVisibility } from 'react-icons/md';

const ResetPasswordPage = () => {
  return (
    <section className="reset_container">
      <article className="reset_header">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width="250"
          alt="Supermart.ng"
        />
      </article>

      <article className="reset_header_right_left">
        <article className="reset_right">
          <div className="reset_right_content">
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

            <div className="reset_features">
              <div className="reset_feature">
                <TbTruck />
                <span>Delivery all across</span>
              </div>

              <div className="reset_feature">
                <TbShieldCheck />
                <span>Secure & Reliable</span>
              </div>

              <div className="reset_feature">
                <TbLeaf />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="reset_left">
          <div className="reset_form">
            <h2>Reset Password</h2>

            <p className="reset_welcome">Create a new strong password</p>

            <form>
              <div className="reset_input_group">
                <label>Password</label>

                <div className="reset_password">
                  <input type="password" placeholder="Create a password" />
                  <MdVisibility className="reset_visibility" />
                </div>
              </div>

              <div className="reset_input_group">
                <label>Confirm Password</label>

                <div className="reset_password">
                  <input type="password" placeholder="Re-enter a password" />
                  <MdVisibility className="reset_visibility" />
                </div>
              </div>

              <button type="submit" className="reset_button">
                Reset Password
              </button>

              <p className="reset_signup">
                New to this platform? <a href="/signup">Sign Up</a>
              </p>
            </form>
          </div>
        </article>
      </article>
    </section>
  );
};

export default ResetPasswordPage;
