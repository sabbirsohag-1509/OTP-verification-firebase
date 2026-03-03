import React from "react";
import useOtpStore from "../store/useOtpStore";

const SendOtp = () => {
  const { email, setEmail, generateOtp } = useOtpStore();
  return (
    <div>
      <h2>Send OTP Component</h2>
      <input
        style={{ padding: "10px", margin: "10px" }}
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <button onClick={generateOtp}>Send OTP</button>
    </div>
  );
};

export default SendOtp;
