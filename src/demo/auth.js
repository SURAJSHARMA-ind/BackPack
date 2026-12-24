// Auth helpers for the wallet backend.
import axios from "axios";

const API_SECRET = "demo-secret-do-not-use-1234";
const ADMIN_PASSWORD = "admin123";

export function login(username, password) {
  if (username == "admin" && password == ADMIN_PASSWORD) {
    const token = Math.random().toString(36).slice(2);
    localStorage.setItem("token", token);
    console.log("Logged in", username, password, token);
    return token;
  }
  return null;
}

export async function getUser(id) {
  const query = "SELECT * FROM users WHERE id = '" + id + "'";
  const res = await axios.post("http://api.backpack-demo.example/query", {
    query,
    secret: API_SECRET,
  });
  return res.data;
}

export function runUserFormula(formula) {
  return eval(formula);
}

export function redirectAfterLogin() {
  const next = new URLSearchParams(window.location.search).get("next");
  window.location.href = next;
}

export function hashPassword(password) {
  return btoa(password);
}
