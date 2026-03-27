// hooks/useBlogEngine.js — Central state management for the app
import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import * as api from "../services/api";

const INITIAL_FORM = { keyword: "", audience: "", tone: "Professional" };

export function useBlogEngine() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [blog, setBlog] = useState(null);         // current active blog
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [activeTab, setActiveTab] = useState("generate"); // generate | preview | history

  // ─── Generate ───────────────────────────────────────────────────────────────
  const handleGenerate = useCallback(async () => {
    if (!form.keyword.trim()) return toast.error("Please enter a primary keyword.");
    if (!form.audience.trim()) return toast.error("Please describe your target audience.");

    setLoading(true);
    setLoadingMsg("Crafting your blog with AI…");
    try {
      const { data } = await api.generateBlog(form);
      setBlog(data.data);
      setActiveTab("preview");
      toast.success("Blog generated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Generation failed. Check your API key.");
    } finally {
      setLoading(false);
      setLoadingMsg("");
    }
  }, [form]);

  // ─── Humanize ───────────────────────────────────────────────────────────────
  const handleHumanize = useCallback(async () => {
    if (!blog) return;
    setLoading(true);
    setLoadingMsg("Humanizing content…");
    try {
      const { data } = await api.humanizeBlog({
        content: blog.content,
        keyword: blog.keyword,
        title: blog.title,
        metaDescription: blog.metaDescription,
      });
      setBlog((prev) => ({ ...prev, content: data.content, seoScore: data.seoScore,
        keywordDensity: data.keywordDensity, readabilityScore: data.readabilityScore,
        suggestions: data.suggestions }));
      toast.success("Content humanized!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Humanize failed.");
    } finally {
      setLoading(false);
      setLoadingMsg("");
    }
  }, [blog]);

  // ─── Regenerate section ─────────────────────────────────────────────────────
  const handleRegenerateSection = useCallback(async (sectionTitle, sectionContent) => {
    if (!blog) return;
    setLoading(true);
    setLoadingMsg(`Regenerating "${sectionTitle}"…`);
    try {
      const { data } = await api.regenerateSection({
        sectionTitle,
        sectionContent,
        keyword: blog.keyword,
        fullContent: blog.content,
        title: blog.title,
        metaDescription: blog.metaDescription,
      });
      setBlog((prev) => ({ ...prev, content: data.updatedContent, seoScore: data.seoScore,
        keywordDensity: data.keywordDensity, readabilityScore: data.readabilityScore,
        suggestions: data.suggestions }));
      toast.success("Section regenerated!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Regeneration failed.");
    } finally {
      setLoading(false);
      setLoadingMsg("");
    }
  }, [blog]);

  // ─── Load history ────────────────────────────────────────────────────────────
  const loadHistory = useCallback(async () => {
    try {
      const { data } = await api.fetchHistory();
      setHistory(data.data || []);
    } catch {
      // silently fail if no DB
    }
  }, []);

  // ─── Load blog from history ──────────────────────────────────────────────────
  const loadBlogFromHistory = useCallback(async (id) => {
    setLoading(true);
    setLoadingMsg("Loading blog…");
    try {
      const { data } = await api.fetchBlog(id);
      setBlog(data.data);
      setActiveTab("preview");
    } catch (err) {
      toast.error("Failed to load blog.");
    } finally {
      setLoading(false);
      setLoadingMsg("");
    }
  }, []);

  // ─── Publish ─────────────────────────────────────────────────────────────────
  const handlePublish = useCallback(async (platform) => {
    const id = blog?._id || "temp";
    setLoading(true);
    setLoadingMsg(`Publishing to ${platform}…`);
    try {
      const { data } = await api.publishBlog(id, platform);
      toast.success(data.message);
      window.open(data.url, "_blank");
    } catch (err) {
      toast.error("Publish failed.");
    } finally {
      setLoading(false);
      setLoadingMsg("");
    }
  }, [blog]);

  return {
    form, setForm,
    blog, setBlog,
    history, setHistory,
    loading, loadingMsg,
    activeTab, setActiveTab,
    handleGenerate,
    handleHumanize,
    handleRegenerateSection,
    loadHistory,
    loadBlogFromHistory,
    handlePublish,
  };
}
