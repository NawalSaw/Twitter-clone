import User from "../models/user.models.js";
import Post from "../models/post.model.js";
import Notification from "../models/notification.models.js";

import { v2 as cloudinary } from "cloudinary";
import { login } from "./auth_controllers.js";

export const createPost = async (req, res) => {
  try {
    const { text } = req.body;
    let { img } = req.body;
    const userId = req.user._id.toString();

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!text && !img) {
      return res.status(400).json({ error: "Please provide text or image" });
    }

    if (img) {
      const uploadedImage = await cloudinary.uploader.upload(img);
      img = uploadedImage.secure_url;
    }

    const newPost = new Post({
      user: userId,
      text,
      img,
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error in createPost controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to create post (Internal server error)." });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    if (post.image) {
      const imgId = post.image.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(imgId);
    }

    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error in deletePost controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to delete post (Internal server error)." });
  }
};

export const commentOnPost = async (req, res) => {
  try {
    const { text } = req.body;
    const postId = req.params.id;
    const userId = req.user._id;

    if (!text) {
      return res.status(400).json({ error: "Please provide text" });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const comment = {
      user: userId,
      text,
    };

    post.comments.push(comment);
    await post.save();

    const postedComment = post.comments;

    res.status(200).json(postedComment);
  } catch (error) {
    console.error("Error in commentOnPost controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to comment on post (Internal server error)." });
  }
};

export const likeUnlikePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id: postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      // Unlike the post
      await Post.updateOne({ _id: postId }, { $pull: { likes: userId } });
      await User.updateOne({ _id: userId }, { $pull: { likedPosts: postId } });

      const updatedLikes = post.likes.filter(
        (id) => id.toString() !== userId.toString()
      );

      res.status(200).json(updatedLikes);
    } else {
      //like the post
      post.likes.push(userId);
      await User.updateOne({ _id: userId }, { $push: { likedPosts: postId } });
      await post.save();

      const notification = new Notification({
        from: userId,
        to: post.user,
        type: "like",
      });
      await notification.save();

      const updatedLikes = post.likes;

      res.status(200).json(updatedLikes);
    }
  } catch (error) {
    console.error("Error in likeUnlikePost controller:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    if (posts.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error in getAllPosts controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get posts (Internal server error)." });
  }
};

export const getLikedPosts = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const likedPosts = await Post.find({
      _id: { $in: user.likedPosts },
    })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    res.status(200).json(likedPosts);
  } catch (error) {
    console.error("Error in getLikedPosts controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get posts (Internal server error)." });
  }
};

export const getFollowingPosts = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const following = user.following;

    const feedPosts = await Post.find({ user: { $in: following } })
      .sort({ createdAt: -1 })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    res.status(200).json(feedPosts);
  } catch (error) {
    console.error("Error in getFollowingPosts controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get posts (Internal server error)." });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const posts = await Post.find({ user: user._id })
      .sort({ createdAt: -1 })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error in getUserPosts controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get posts (Internal server error)." });
  }
};

export const removeAddToBookmarks = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id: postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isBookmarked = user.bookMarkedPosts.includes(postId);

    if (isBookmarked) {
      //remove from bookmarks
      await User.updateOne(
        { _id: userId },
        { $pull: { bookMarkedPosts: postId } }
      );
      res.status(200).json({ message: "Post removed from bookmarks" });
    } else {
      //add to bookmarks
      await User.updateOne(
        { _id: userId },
        { $push: { bookMarkedPosts: postId } }
      );
      res.status(200).json({ message: "Post added to bookmarks" });
    }
  } catch (error) {}
};

export const getFollowingUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const followedUser = user.following;

    const followingUser = await User.find({ _id: { $in: followedUser } });

    if (!followingUser) {
      return res.status(404).json({ error: "following User not found" });
    }

    res.status(200).json(followingUser);
  } catch (error) {
    console.log("Error in getFollowingUser controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get user (Internal server error)." });
  }
};

export const getBookmarkedPosts = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const bookmarkedPostId = user.bookMarkedPosts;
    const posts = await Post.find({ _id: { $in: bookmarkedPostId } })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    if (!posts) {
      return res.status(404).json({ error: "Posts not found" });
    }

    // const bookMarkedPosts = await Post.find({ _id: { $in: posts } });

    res.status(200).json(posts);
  } catch (error) {
    console.log("Error in getBookmarkedPosts controller:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get posts (Internal server error)." });
  }
};
