// services/api.js — Centralized API calls
import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
  timeout: 60000, // 60s for AI calls
});

// ─── Blog APIs ────────────────────────────────────────────────────────────────
export const generateBlog = (payload) => API.post("/blog/generate", payload);
export const humanizeBlog = (payload) => API.post("/blog/humanize", payload);
export const regenerateSection = (payload) => API.post("/blog/regenerate-section", payload);
export const fetchHistory = () => API.get("/blog/history");
export const fetchBlog = (id) => API.get(`/blog/${id}`);
export const updateBlog = (id, payload) => API.patch(`/blog/${id}`, payload);
export const publishBlog = (id, platform) => API.post(`/blog/${id}/publish`, { platform });

// ─── SEO APIs ─────────────────────────────────────────────────────────────────
export const analyzeSeo = (payload) => API.post("/seo/analyze", payload);
