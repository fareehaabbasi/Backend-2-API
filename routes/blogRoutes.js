const express = require("express");

const router = express.Router();

const {
  getBlogs,
  createBlog,
  getSingleBlog
} = require("../controllers/blogController");

router.get("/", getBlogs);

router.get("/:slug", getSingleBlog);

router.post("/", createBlog);

module.exports = router;