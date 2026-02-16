import axios from "axios";

const baseURL = process.env.REACT_APP_SERVER_URL || "http://localhost:3000";

export async function login(email, password) {
  const { data } = await axios.post(`${baseURL}/auth/login`, {
    email,
    password,
  });
  return data;
}
