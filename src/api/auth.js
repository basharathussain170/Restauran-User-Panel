import API from "./index";

export const registerUser = (data) => API.post("/user", data);
export const verifyOtp = (data) => API.post("/user/verify-otp", data);
export const loginUser = (data) => API.post("/login", data);