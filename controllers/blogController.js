const Blog = require("../models/Blog");

const getBlogs = async (req, res) => {

  const blogs = await Blog.find();

  res.json(blogs);

};

const createBlog = async (req, res) => {

  const blog = await Blog.create(req.body);

  res.json(blog);

};

const getSingleBlog = async (req, res) => {

  const blog = await Blog.findOne({
    slug: req.params.slug
  });

  res.json(blog);

};

module.exports = {
  getBlogs,
  createBlog,
  getSingleBlog
};