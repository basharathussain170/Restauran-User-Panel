import API from "./index";

export const getProfile = () => API.get("/user/profile-details");
export const updateProfile = (data) => API.patch("/user/update-profile", data);
export const getCategories = () => API.get("/categories");

//home
export const getHome = () => API.get("/user/homePage");

//menu
export const getCategory = () => API.get("/admin/category");
export const getCategoryItems = (id) => API.get(`/admin/category/${id}`);

