import axios from "axios";

const BASE_URL = "https://pokeapi.co/api/v2";
const TIMEOUT = 120000;

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
});

export default apiClient;
