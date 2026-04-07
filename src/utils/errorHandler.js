const errorHandler = (error) => {
  // Server se aaya error
  if (error.response) {
    return (
      error.response.data?.message ||
      error.response.data?.error ||
      "Server Error"
    );
  }

  // Request gaya but response nahi aaya
  if (error.request) {
    return "Network Error. Please check your internet connection.";
  }

  // Kuch aur error
  return error.message || "Something went wrong";
};

export default errorHandler;