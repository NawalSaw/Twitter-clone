import express from "express";
import { protectedRoute } from "../middleware/protectedRoute.js";
import {
  commentOnPost,
  createPost,
  deletePost,
  getAllPosts,
  getFollowingPosts,
  getLikedPosts,
  getUserPosts,
  likeUnlikePost,
  removeAddToBookmarks,
  getFollowingUser,
  getBookmarkedPosts
} from "../controllers/post.controllers.js";

const router = express.Router();

router.get("/all", protectedRoute, getAllPosts);
router.get("/following", protectedRoute, getFollowingPosts);
router.get("/likes/:id", protectedRoute, getLikedPosts);
router.get("/user/:username", protectedRoute, getUserPosts);
router.post("/create", protectedRoute, createPost);
router.post("/like/:id", protectedRoute, likeUnlikePost);
router.post("/comment/:id", protectedRoute, commentOnPost);
router.delete("/:id", protectedRoute, deletePost);

router.post("/bookmark/:id", protectedRoute, removeAddToBookmarks);
router.get("/bookmark", protectedRoute, getBookmarkedPosts);
router.get("/getFollowingUser", protectedRoute, getFollowingUser);

export default router;
