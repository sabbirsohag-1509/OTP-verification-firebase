import { create } from "zustand";

const useOtpStore = create((set, get) => ({
  email: "",
  generatedOtp: null,
  userOtp: "",
  isVerified: false,

  timeLeft: 0,
  timerId: null,

  setEmail: (email) => set({ email }),

  generateOtp: () => {
    const otp = Math.floor(100000 + Math.random() * 900000);

    // আগের timer থাকলে clear
    const oldTimer = get().timerId;
    if (oldTimer) clearInterval(oldTimer);

    set({
      generatedOtp: otp,
      isVerified: false,
      timeLeft: 60,
    });

    console.log("OTP (practice):", otp);

    const id = setInterval(() => {
      const current = get().timeLeft;
      if (current <= 1) {
        clearInterval(id);
        set({ timeLeft: 0, generatedOtp: null });
      } else {
        set({ timeLeft: current - 1 });
      }
    }, 1000);

    set({ timerId: id });
  },

  setUserOtp: (otp) => set({ userOtp: otp }),

  verifyOtp: () => {
    const { generatedOtp, userOtp, timeLeft } = get();

    if (!generatedOtp || timeLeft === 0) {
      alert("OTP expired");
      return;
    }

    if (Number(userOtp) === generatedOtp) {
      set({ isVerified: true });
    } else {
      set({ isVerified: false });
    }
  },
}));

export default useOtpStore;