import "./App.css";
import SendOtp from "./component/sendOTP/sendOTP";
import VerifyOtp from "./component/verifyOtp/verifyOtp";

function App() {
  return (
    <>
      <h1>OTP Verification </h1>
      <SendOtp />
      <hr /> 
      <VerifyOtp />
    </>
  );
}

export default App;
