const Post = require("../models/Post");
const slugify = require("../utils/slugify");

const buildUniqueSlug = async (title, currentPostId) => {
  const baseSlug = slugify(title) || "post";
  let slug = baseSlug;
  let counter = 2;

  while (true) {
    const existingPost = await Post.findOne({ slug });
    const isSamePost = existingPost && existingPost._id.toString() === currentPostId?.toString();

    if (!existingPost || isSamePost) {
      return slug;
    }

    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }
};

const getPosts = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.mine === "true") {
      if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      filter.author = req.user._id;
    }

    const posts = await Post.find(filter)
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({ posts });
  } catch (error) {
    return next(error);
  }
};

const getPostBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug }).populate("author", "name email");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json({ post });
  } catch (error) {
    return next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, body } = req.body;
    const slug = await buildUniqueSlug(title);

    const post = await Post.create({
      title,
      slug,
      body,
      author: req.user._id
    });

    await post.populate("author", "name email");
    return res.status(201).json({ message: "Post created", post });
  } catch (error) {
    return next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }

    post.title = req.body.title;
    post.body = req.body.body;
    post.slug = await buildUniqueSlug(req.body.title, post._id);

    await post.save();
    await post.populate("author", "name email");

    return res.status(200).json({ message: "Post updated", post });
  } catch (error) {
    return next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }

    await post.deleteOne();
    return res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost
};
