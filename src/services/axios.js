import axios from "axios";
const instance = axios.create
(
    {
        baseURL:"http://192.168.1.178:3000",
        withCredentials:false,
    }
)
export default instance;