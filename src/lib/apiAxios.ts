import clientEnv from "@/utils/clientEnv";
import axios from "axios";

const apiAxios = axios.create({
  baseURL: clientEnv.NEXT_PUBLIC_API_URL,
  validateStatus: (_) => true,
});

export default apiAxios;
