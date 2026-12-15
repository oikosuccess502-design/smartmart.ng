import React from "react";
import LoginPage from "./Pages/LoginPage.jsx";
import SignUpPage from "./Pages/SignUpPage.jsx";
import ResetPasswordPage from "./Pages/ResetPasswordPage.jsx";
import ForgetPasswordPage from "./Pages/ForgetPasswordPage.jsx";
import VerifyOtpPage from "./Pages/VerifyOtpPage.jsx";      

const App = () => {
  return (
    <>
      <SignUpPage />
      <LoginPage />
      <ResetPasswordPage />
      <ForgetPasswordPage />
      <VerifyOtpPage />
    </>
  );
};

export default App;
