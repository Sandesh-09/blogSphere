const express = require("express");
const { body, param } = require("express-validator");
const {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost
} = require("../controllers/postController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const router = express.Router();

const postValidation = [
  body("title")
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage("Title must be between 1 and 200 characters"),
  body("body")
    .trim()
    .isLength({ min: 1, max: 10000 })
    .withMessage("Body must be between 1 and 10000 characters")
];

router.get("/", optionalAuth, getPosts);
router.get("/:slug", param("slug").trim().notEmpty().withMessage("Slug is required"), validate, getPostBySlug);
router.post("/", protect, postValidation, validate, createPost);
router.put("/:id", protect, param("id").isMongoId().withMessage("Invalid post id"), postValidation, validate, updatePost);
router.delete("/:id", protect, param("id").isMongoId().withMessage("Invalid post id"), validate, deletePost);

module.exports = router;
