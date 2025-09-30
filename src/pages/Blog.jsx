import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard.jsx";
import { posts as seedPosts } from "../data/blog.js";
import Modal from "../components/Modal.jsx";

export default function Blog() {
  const [items, setItems] = useState(seedPosts);
  const [form, setForm] = useState({
    title: "",
    category: "Movies",
    image: "",
    content: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("hub254_posts");
      if (raw) {
        const stored = JSON.parse(raw);
        if (Array.isArray(stored)) setItems([...stored, ...seedPosts]);
      }
    } catch {}
  }, []);

  function onPublish(e) {
    e.preventDefault();
    const isEditing = Boolean(editingId);
    const id = isEditing ? editingId : `bl_local_${Date.now()}`;
    const author = "You";
    const date = new Date().toISOString().slice(0, 10);
    const post = {
      id,
      title: form.title || "Untitled",
      category: form.category,
      author,
      date,
      image:
        form.image ||
        "https://images.unsplash.com/photo-1523419409543-8f8d340d5311?q=80&w=1200&auto=format&fit=crop",
      excerpt:
        (form.content || "").slice(0, 100) +
        (form.content.length > 100 ? "…" : ""),
      content: form.content,
    };
    setItems((prev) => {
      if (isEditing) {
        return prev.map((p) => (p.id === id ? post : p));
      }
      return [post, ...prev];
    });
    try {
      const raw = localStorage.getItem("hub254_posts");
      const arr = raw ? JSON.parse(raw) : [];
      const next = isEditing
        ? arr.map((p) => (p.id === id ? post : p))
        : [post, ...arr];
      localStorage.setItem("hub254_posts", JSON.stringify(next));
    } catch {}
    setEditingId(null);
    setForm({ title: "", category: "Movies", image: "", content: "" });
  }

  function onDelete(id) {
    if (!String(id).startsWith("bl_local_")) return;
    if (!window.confirm("Delete this local post? This cannot be undone."))
      return;
    setItems((prev) => prev.filter((p) => p.id !== id));
    try {
      const raw = localStorage.getItem("hub254_posts");
      const arr = raw ? JSON.parse(raw) : [];
      localStorage.setItem(
        "hub254_posts",
        JSON.stringify(arr.filter((p) => p.id !== id))
      );
    } catch {}
  }

  function onEdit(post) {
    if (!String(post.id).startsWith("bl_local_")) return;
    setEditingId(post.id);
    setForm({
      title: post.title,
      category: post.category,
      image: post.image,
      content: post.content || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="container-responsive py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Blog</h1>
        <button
          onClick={() => setOpenCreate(true)}
          className="px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900"
        >
          Create Post
        </button>
      </div>

      <Modal
        open={openCreate}
        onClose={() => {
          setOpenCreate(false);
          setEditingId(null);
        }}
        title={editingId ? "Edit blog post" : "Create a blog post"}
      >
        <form
          className="grid gap-3 md:grid-cols-2"
          onSubmit={(e) => {
            onPublish(e);
            setOpenCreate(false);
          }}
        >
          <label className="text-sm">
            <span className="block text-gray-700 dark:text-gray-300">
              Title
            </span>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              placeholder="Post title"
            />
          </label>
          <label className="text-sm">
            <span className="block text-gray-700 dark:text-gray-300">
              Category
            </span>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            >
              <option value="Movies">Movies</option>
              <option value="Football">Football</option>
              <option value="Local">Local</option>
            </select>
          </label>
          <label className="text-sm md:col-span-2">
            <span className="block text-gray-700 dark:text-gray-300">
              Image URL
            </span>
            <input
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              placeholder="https://..."
            />
          </label>
          <label className="text-sm md:col-span-2">
            <span className="block text-gray-700 dark:text-gray-300">
              Content
            </span>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows="6"
              className="mt-1 w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              placeholder="Write your post..."
            />
          </label>
          <div className="md:col-span-2 flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900"
            >
              {editingId ? "Update" : "Publish"}
            </button>
            <button
              type="button"
              onClick={() =>
                setForm({
                  title: "",
                  category: "Movies",
                  image: "",
                  content: "",
                })
              }
              className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700"
            >
              Clear
            </button>
          </div>
        </form>
      </Modal>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-6 gap-5 full-bleed">
        {items.map((p) => (
          <div key={p.id} className="relative group">
            <BlogCard post={p} />
            {String(p.id).startsWith("bl_local_") && (
              <>
                <span className="absolute left-2 top-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-600 text-white shadow">
                  Local
                </span>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="px-2 py-1 text-xs rounded-lg bg-white/90 dark:bg-gray-800 border border-gray-300 dark:border-gray-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(p.id)}
                    className="px-2 py-1 text-xs rounded-lg bg-red-600 text-white"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
