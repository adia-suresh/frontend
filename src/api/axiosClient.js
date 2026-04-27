import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:2000", 
});


axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response && error.response.status === 401) {
      console.log("Session expired. Logging out...");

      
      localStorage.removeItem("token");

      
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default axiosClient;