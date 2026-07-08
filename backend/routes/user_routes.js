import express from "express";
import { protectedRoute } from "../middleware/protectedRoute.js";
import {
  followUnfollowUser,
  getSuggestedUsers,
  getuserprofile,
  updateUserProfile,
} from "../controllers/user_controller.js";
const router = express.Router();

router.get("/profile/:username", protectedRoute, getuserprofile);
router.get("/suggested", protectedRoute, getSuggestedUsers);
router.post("/follow/:id", protectedRoute, followUnfollowUser);
router.post("/update",protectedRoute,updateUserProfile);

export default router;
