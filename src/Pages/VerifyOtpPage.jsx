import React from 'react';
import '../Style/VerifyOtpPage.css';
import { TbTruck } from 'react-icons/tb';
import { TbShieldCheck } from 'react-icons/tb';
import { TbLeaf } from 'react-icons/tb';

const VerifyOtpPage = () => {
  return (
    <section className="otp_container">
      <article className="otp_header">
        <img
          src="https://www.supermart.ng/cdn/shop/files/Supermart_logo_Rectangle.svg?v=1699967444&width=500"
          width="250"
          alt="Supermart.ng"
        />
      </article>

      <article className="otp_header_right_left">
        <article className="otp_right">
          <div className="otp_right_content">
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

            <div className="otp_features">
              <div className="otp_feature">
                <TbTruck />
                <span>Delivery all across</span>
              </div>

              <div className="otp_feature">
                <TbShieldCheck />
                <span>Secure & Reliable</span>
              </div>

              <div className="otp_feature">
                <TbLeaf />
                <span>Fresh & Quality</span>
              </div>
            </div>
          </div>
        </article>

        <article className="otp_left">
          <div className="otp_form">
            <h2>Enter OTP Code</h2>

            <p className="otp_welcome">We sent a 6-digit code to your email</p>

            <form>
              <div className="otp_inputs">
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
              </div>

              <p className="otp_resend_time">
                Resend code in: <span>2:00</span>
              </p>

              <button type="submit" className="otp_button">
                Verify
              </button>

              <p className="otp_resend">
                Didn't receive the code?{' '}
                <a href="/forgot-password">Resend Code</a>
              </p>
            </form>
          </div>
        </article>
      </article>
    </section>
  );
};

export default VerifyOtpPage;
