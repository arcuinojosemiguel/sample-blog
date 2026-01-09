import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { getBlogs } from "../features/blog";
import {
  setBlogsList,
  setCurrentPage,
  setLoading,
} from "../features/blogs/blogSlice";
import { signOut } from "../features/auth";
import { clearUser } from "../features/auth/authSlice";
import { deleteBlog } from "../features/blog";
import "./BlogList.css";

const BlogList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    list: blogs,
    currentPage,
    totalPages,
    loading,
  } = useSelector((state: RootState) => state.blogs);
  const { user } = useSelector((state: RootState) => state.auth);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadBlogs(currentPage);
  }, [currentPage]);

  const loadBlogs = async (page: number) => {
    dispatch(setLoading(true));
    try {
      const data = await getBlogs(page);
      dispatch(setBlogsList(data));
    } catch (error: any) {
      console.error("Error loading blogs:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      dispatch(clearUser());
      navigate("/login");
    } catch (error: any) {
      console.error("Error logging out:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    setDeleting(id);
    try {
      await deleteBlog(id);
      await loadBlogs(currentPage);
    } catch (error: any) {
      alert("Failed to delete blog: " + error.message);
    } finally {
      setDeleting(null);
    }
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  return (
    <div className="blog-list-container">
      <header className="blog-header">
        <h1>My Blog</h1>
        <div className="header-actions">
          <span className="user-email">{user?.email}</span>
          <button
            onClick={() => navigate("/blogs/create")}
            className="btn-primary"
          >
            Create Blog
          </button>
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </header>

      {loading ? (
        <div className="loading">Loading blogs...</div>
      ) : blogs.length === 0 ? (
        <div className="empty-state">
          <p>No blogs yet. Create your first blog!</p>
          <button
            onClick={() => navigate("/blogs/create")}
            className="btn-primary"
          >
            Create Blog
          </button>
        </div>
      ) : (
        <>
          <div className="blogs-grid">
            {blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
                <h2>{blog.title}</h2>
                <p className="blog-content">
                  {blog.content.substring(0, 200)}...
                </p>
                <div className="blog-meta">
                  <span className="blog-date">
                    {new Date(blog.created_at).toLocaleDateString()}
                  </span>
                  {blog.author_id === user?.id && (
                    <div className="blog-actions">
                      <button
                        onClick={() => navigate(`/blogs/edit/${blog.id}`)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(blog.id)}
                        disabled={deleting === blog.id}
                        className="btn-delete"
                      >
                        {deleting === blog.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn-page"
              >
                Previous
              </button>
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn-page"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogList;
