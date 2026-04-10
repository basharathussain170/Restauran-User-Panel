import API from "./index";

export const registerUser = (data) => API.post("/user", data);
export const verifyOtp = (data) => API.post("/user/verify-otp", data);
export const resendOtp = (data) => API.post("/user/resend-otp", data);

export const loginUser = (data) => API.post("/user/login", data);
export const forgetPassword = (data) => API.post("/user/forgot-password", data);
export const isMatchedOtp = (data) => API.post("/user/verify-forgot-otp", data);
export const resetPassword = (data) => API.post("/user/reset-password", data);