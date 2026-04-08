import API from "./index";

export const registerUser = (data) => API.post("/user", data);
export const verifyOtp = (data) => API.post("/user/verify-otp", data);
export const resendOtp = (data) => API.post("/user/resend-otp", data);

export const loginUser = (data) => API.post("/user/login", data);