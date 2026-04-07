import API from "./index";

export const getProfile = () => API.get("/profile");
export const getCategories = () => API.get("/categories");