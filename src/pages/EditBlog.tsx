import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBlogById, updateBlog } from "../features/blog";
import "./BlogForm.css";

const EditBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingBlog, setLoadingBlog] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      loadBlog(id);
    }
  }, [id]);

  const loadBlog = async (blogId: string) => {
    try {
      const blog = await getBlogById(blogId);
      setTitle(blog.title);
      setContent(blog.content);
    } catch (err: any) {
      setError("Failed to load blog: " + err.message);
    } finally {
      setLoadingBlog(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required");
      return;
    }

    if (!id) {
      setError("Blog ID is missing");
      return;
    }

    setLoading(true);

    try {
      await updateBlog({ id, title, content });
      navigate("/blogs");
    } catch (err: any) {
      setError(err.message || "Failed to update blog");
    } finally {
      setLoading(false);
    }
  };

  if (loadingBlog) {
    return <div className="loading">Loading blog...</div>;
  }

  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <div className="form-header">
          <h1>Edit Blog</h1>
          <button onClick={() => navigate("/blogs")} className="btn-back">
            Back to Blogs
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your blog content..."
              rows={15}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/blogs")}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? "Updating..." : "Update Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;
