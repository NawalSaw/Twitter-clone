# Twitter Clone

A full-stack Twitter/X clone built with the **MERN stack** (MongoDB, Express, React, Node.js). Features authentication, posting, liking, commenting, bookmarking, following, notifications, and image uploads via Cloudinary.

![Stack](https://img.shields.io/badge/stack-MERN-green) ![React](https://img.shields.io/badge/React-18-61DAFB) ![Express](https://img.shields.io/badge/Express-4.19-000000) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4) ![DaisyUI](https://img.shields.io/badge/DaisyUI-4.10-5A0EF8)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Database Models](#database-models)
- [Authentication](#authentication)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Core Social Features
- **Authentication** — Sign up, log in, log out with JWT-based sessions (HTTP-only cookies)
- **Posts** — Create posts with text and images; delete your own posts
- **Feed** — "For You" (all posts) and "Following" (posts from people you follow) tabs
- **Like / Unlike** — Toggle likes on posts with optimistic UI updates
- **Comment** — Add comments to any post
- **Bookmark** — Save posts to read later; view all bookmarked posts
- **Follow / Unfollow** — Follow and unfollow users with one-click toggle
- **User Profiles** — View any user's profile with their posts, liked posts, followers, and following counts
- **Edit Profile** — Update username, fullname, email, bio, link, profile image, cover image, and password
- **Notifications** — Receive real-time-like notifications for likes and follows; mark as read or delete

### Technical Features
- **Server State Management** — Powered by TanStack React Query (caching, optimistic updates, background refetching)
- **Image Uploads** — Cloudinary integration for post images, profile pictures, and cover photos
- **Responsive UI** — Tailwind CSS + DaisyUI components with a Twitter-inspired dark theme
- **Loading Skeletons** — Placeholder animations while data loads

---

## Tech Stack

| Layer           | Technology                                                                 |
| --------------- | -------------------------------------------------------------------------- |
| **Backend**     | Node.js, Express 4.19, Mongoose 8.3, JWT, bcryptjs, Cloudinary SDK        |
| **Frontend**    | React 18, Vite 5, React Router 6, TanStack React Query 5                   |
| **Database**    | MongoDB Atlas (cloud-hosted)                                               |
| **Styling**     | Tailwind CSS 3.4, DaisyUI 4.10                                             |
| **Auth**        | JSON Web Tokens (HTTP-only cookies), bcryptjs password hashing             |
| **Media**       | Cloudinary (image upload & management)                                     |
| **Notifications** | react-hot-toast for in-app toasts                                         |
| **Linting**     | ESLint 8                                                                   |

---

## Project Structure

```
TWITTER-CLONE/
├── .env                          # Environment variables (MongoDB, JWT, Cloudinary)
├── package.json                  # Backend dependencies & scripts
├── backend/
│   ├── server.js                 # Express app entry point
│   ├── controllers/              # Route handler logic
│   │   ├── auth.controller.js
│   │   ├── post.controller.js
│   │   ├── user.controller.js
│   │   └── notification.controller.js
│   ├── db/
│   │   └── connectMongoDB.js     # Mongoose connection
│   ├── lib/utils/
│   │   └── generateToken.js      # JWT token generation & cookie setter
│   ├── middleware/
│   │   └── protectedRoute.js     # Auth guard middleware
│   ├── models/
│   │   ├── user.model.js
│   │   ├── post.model.js
│   │   └── notification.model.js
│   └── routes/
│       ├── auth.route.js
│       ├── post.route.js
│       ├── user.route.js
│       └── notification.route.js
├── frontend/
│   ├── package.json              # Frontend dependencies & scripts
│   ├── index.html
│   ├── vite.config.js            # Vite config (proxy /api -> localhost:5000)
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/                   # Static assets (avatars, placeholders)
│   └── src/
│       ├── main.jsx              # React entry point
│       ├── App.jsx               # Routing & auth check
│       ├── index.css             # Tailwind directives
│       ├── components/
│       │   ├── common/           # Sidebar, RightPanel, Posts, Post, LoadingSpinner
│       │   ├── skeletons/        # PostSkeleton, ProfileHeaderSkeleton, RightPanelSkeleton
│       │   └── svgs/             # Inline SVG components
│       ├── hooks/                # useFollow, useUpdateUserProfile
│       ├── pages/
│       │   ├── auth/             # LoginPage, SignUpPage
│       │   ├── home/             # HomePage, CreatePost
│       │   ├── notification/     # NotificationPage
│       │   ├── profile/          # ProfilePage, EditProfileModal
│       │   └── bookmark/         # BookmarkPage
│       └── utils/                # Date formatting helpers, dummy data
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A MongoDB Atlas account (or local MongoDB instance)
- A Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/twitter-clone.git
   cd twitter-clone
   ```

2. **Install backend dependencies**

   ```bash
   npm install
   ```

3. **Install frontend dependencies**

   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**

   Create a `.env` file in the root directory and populate it with your values:

   ```env
   MONGO_URL=your_mongodb_atlas_connection_string
   PORT=5000
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

5. **Run the application**

   Start the backend (Terminal 1):

   ```bash
   npm run dev
   ```

   Start the frontend (Terminal 2):

   ```bash
   cd frontend
   npm run dev
   ```

6. **Open the app**

   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

   > The Vite dev server proxies `/api/*` requests to the Express backend on port 5000, so no CORS issues in development.

---

## Environment Variables

| Variable                   | Required | Description                                            |
| -------------------------- | -------- | ------------------------------------------------------ |
| `MONGO_URL`                | Yes      | MongoDB connection string                              |
| `PORT`                     | No       | Backend server port (default: `8000`)                  |
| `JWT_SECRET`               | Yes      | Secret key for signing JWT tokens                      |
| `NODE_ENV`                 | No       | `development` or `production` (affects cookie `secure` flag) |
| `CLOUDINARY_CLOUD_NAME`    | Yes      | Cloudinary account name                                |
| `CLOUDINARY_API_KEY`       | Yes      | Cloudinary API key                                     |
| `CLOUDINARY_API_SECRET`    | Yes      | Cloudinary API secret                                  |

---

## API Reference

### Authentication (`/api/auth`)

| Method | Endpoint       | Auth | Description                |
| ------ | -------------- | ---- | -------------------------- |
| POST   | `/signup`      | No   | Register a new user        |
| POST   | `/login`       | No   | Log in with email/password |
| POST   | `/logout`      | No   | Clear session cookie       |
| GET    | `/me`          | Yes  | Get current authenticated user |

### Users (`/api/user`)

| Method | Endpoint               | Auth | Description                       |
| ------ | ---------------------- | ---- | --------------------------------- |
| GET    | `/profile/:username`   | Yes  | Get a user's public profile       |
| GET    | `/suggested`           | Yes  | Get 4 random suggested users      |
| POST   | `/follow/:id`          | Yes  | Follow / unfollow a user (toggle) |
| POST   | `/update`              | Yes  | Update own profile                |

### Posts (`/api/posts`)

| Method | Endpoint               | Auth | Description                              |
| ------ | ---------------------- | ---- | ---------------------------------------- |
| GET    | `/all`                 | Yes  | Get all posts (newest first)             |
| GET    | `/following`           | Yes  | Get posts from users you follow (feed)   |
| GET    | `/likes/:id`           | Yes  | Get posts liked by a specific user       |
| GET    | `/user/:username`      | Yes  | Get posts by a specific username         |
| POST   | `/create`              | Yes  | Create a new post (text + optional image)|
| POST   | `/like/:id`            | Yes  | Like / unlike a post (toggle)            |
| POST   | `/comment/:id`         | Yes  | Comment on a post                        |
| POST   | `/bookmark/:id`        | Yes  | Bookmark / unbookmark a post (toggle)    |
| GET    | `/bookmark`            | Yes  | Get all bookmarked posts                 |
| GET    | `/getFollowingUser`    | Yes  | Get user objects of people you follow    |
| DELETE | `/:id`                 | Yes  | Delete own post                          |

### Notifications (`/api/notification`)

| Method | Endpoint      | Auth | Description                                |
| ------ | ------------- | ---- | ------------------------------------------ |
| GET    | `/`           | Yes  | Get all notifications (marks them as read) |
| DELETE | `/`           | Yes  | Delete all notifications                   |
| DELETE | `/:id`        | Yes  | Delete a single notification               |

---

## Database Models

### User

| Field             | Type        | Description                         |
| ----------------- | ----------- | ----------------------------------- |
| `username`        | String      | Unique, required                    |
| `fullname`        | String      | Required                            |
| `email`           | String      | Unique, required                    |
| `password`        | String      | Hashed with bcrypt, min 8 chars     |
| `followers`       | [ObjectId]  | References User                     |
| `following`       | [ObjectId]  | References User                     |
| `profileImg`      | String      | Cloudinary URL                      |
| `coverImg`        | String      | Cloudinary URL                      |
| `bio`             | String      |                                     |
| `link`            | String      |                                     |
| `likedPosts`      | [ObjectId]  | References Post                     |
| `bookMarkedPosts` | [ObjectId]  | References Post                     |
| `createdAt` / `updatedAt` | Date | Auto-managed timestamps             |

### Post

| Field       | Type                                 | Description          |
| ----------- | ------------------------------------ | -------------------- |
| `user`      | ObjectId                             | Ref User, required   |
| `text`      | String                               |                      |
| `img`       | String                               | Cloudinary URL       |
| `likes`     | [ObjectId]                           | Ref User             |
| `comments`  | [{ text: String, user: ObjectId }]   | Embedded subdocs     |
| `createdAt` / `updatedAt` | Date          | Auto-managed timestamps |

### Notification

| Field       | Type      | Description                              |
| ----------- | --------- | ---------------------------------------- |
| `from`      | ObjectId  | Ref User (who triggered the notification)|
| `to`        | ObjectId  | Ref User (recipient)                     |
| `type`      | String    | Enum: `"like"` or `"follow"`            |
| `read`      | Boolean   | Default: `false`                         |
| `createdAt` / `updatedAt` | Date | Auto-managed timestamps                  |

---

## Authentication

The app uses **JWT-based authentication** with HTTP-only cookies:

1. On signup or login, the server generates a JWT containing `{ userId }`, signed with `JWT_SECRET`, and sets it as an HTTP-only cookie named `jwtToken` with a 30-day expiry.
2. Protected routes use the `protectedRoute` middleware, which reads the cookie, verifies the token, looks up the user, and attaches `req.user`.
3. On logout, the cookie is cleared.
4. The frontend checks auth status on app load by calling `GET /api/auth/me`. If unauthenticated, the user is redirected to `/login`.

---

## Scripts

### Root (Backend)

| Script    | Command                          | Description                       |
| --------- | -------------------------------- | --------------------------------- |
| `dev`     | `nodemon backend/server.js`      | Start backend with hot-reload     |
| `start`   | `node backend/server.js`         | Start backend in production mode  |

### Frontend

| Script    | Command          | Description                         |
| --------- | ---------------- | ----------------------------------- |
| `dev`     | `vite`           | Start Vite dev server (port 3000)   |
| `build`   | `vite build`     | Build for production                |
| `preview` | `vite preview`   | Preview production build            |
| `lint`    | `eslint . --ext js,jsx` | Run ESLint                    |

---

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is for educational purposes. Feel free to use it as a reference or starting point for your own projects.

---

## Acknowledgments

- Built as a full-stack learning project
- Inspired by Twitter/X
- Uses [DaisyUI](https://daisyui.com/) components with the "black" theme
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
