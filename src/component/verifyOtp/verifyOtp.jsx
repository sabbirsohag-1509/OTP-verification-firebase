import useOtpStore from "../store/useOtpStore";

const VerifyOtp = () => {
  const {
    userOtp,
    setUserOtp,
    verifyOtp,
    isVerified,
    timeLeft,
  } = useOtpStore();

  return (
    <div>
      <h2>Verify OTP</h2>

      <input
        type="text"
        placeholder="Enter OTP"
        value={userOtp}
        onChange={(e) => setUserOtp(e.target.value)}
      />

      <br /><br />

      <button onClick={verifyOtp}>Verify</button>

      <p>
        ⏱️ Time left:{" "}
        {timeLeft > 0 ? `${timeLeft}s` : "Expired"}
      </p>

      <p>
        {isVerified
          ? "✅ OTP Verified"
          : "❌ Not verified"}
      </p>
    </div>
  );
};

export default VerifyOtp;