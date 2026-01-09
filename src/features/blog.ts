import { supabase } from "../lib/supabase";
import type { Blog } from "../lib/supabase";

export interface CreateBlogData {
  title: string;
  content: string;
}

export interface UpdateBlogData {
  id: string;
  title: string;
  content: string;
}

const ITEMS_PER_PAGE = 10;

export const getBlogs = async (page: number = 1) => {
  const from = (page - 1) * ITEMS_PER_PAGE;
  const to = from + ITEMS_PER_PAGE - 1;

  const { data, error, count } = await supabase
    .from("blogs")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  return {
    blogs: data as Blog[],
    totalCount: count || 0,
    totalPages: Math.ceil((count || 0) / ITEMS_PER_PAGE),
  };
};

export const getBlogById = async (id: string) => {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data as Blog;
};

export const createBlog = async ({ title, content }: CreateBlogData) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("blogs")
    .insert([{ title, content, author_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data as Blog;
};

export const updateBlog = async ({ id, title, content }: UpdateBlogData) => {
  const { data, error } = await supabase
    .from("blogs")
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Blog;
};

export const deleteBlog = async (id: string) => {
  const { error } = await supabase.from("blogs").delete().eq("id", id);

  if (error) throw error;
};
