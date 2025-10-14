import axios from "axios";

// định nghĩa url
const API_BASE_URL = "http://localhost:8000";
const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
axiosClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response) => {
    //Nếu request thành công → trả dữ liệu về
    return response;
  },
  (error) => {
    //Nếu có lỗi từ phía server → log lỗi ra console
    console.error("API Error:", error);
    // Đẩy lỗi ra để phần gọi xử lý
    return Promise.reject(error);
  }
);
export default axiosClient;
