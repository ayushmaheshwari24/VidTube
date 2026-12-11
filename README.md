# VidTube Backend

A full-featured video-sharing and social platform REST API built with Node.js, Express 5, MongoDB, Mongoose, JWT authentication, Multer, and Cloudinary.

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5
- **Database & ODM:** MongoDB, Mongoose, `mongoose-aggregate-paginate-v2`
- **Authentication & Security:** JSON Web Tokens (Access & Refresh Tokens), `bcrypt`, `cookie-parser`, `cors`
- **Media Storage & Uploads:** Multer, Cloudinary

## Features

- **User & Channel Management:** Registration with avatar and cover image upload, JWT login/logout, refresh token rotation, password updates, channel profile analytics, and watch history tracking.
- **Video Management:** Paginated video feed with search and sorting, video/thumbnail upload to Cloudinary, view count increments, publish status toggling, and full CRUD operations.
- **Social Engagement:** Nested MongoDB aggregation pipelines for video comments, toggle likes (videos, comments, tweets), channel subscriptions, community tweets, and custom playlists.
- **Creator Dashboard:** Aggregated channel statistics covering total subscribers, videos, views, and likes.

## Project Structure

```text
src/
├── controllers/    # Route handlers and MongoDB aggregation pipelines
├── db/             # MongoDB connection setup
├── middlewares/    # JWT verification, Multer file handling, global error handler
├── models/         # Mongoose schemas (User, Video, Comment, Like, Playlist, Subscription, Tweet)
├── routes/         # Modular Express v1 API routers
├── utils/          # Custom ApiError, ApiResponse, asyncHandler, Cloudinary helpers
├── app.js          # Express app configuration and middleware registration
└── index.js        # Entry point and server bootstrap
```

## API Endpoints (`/api/v1`)

| Module | Base Path | Key Endpoints |
| :--- | :--- | :--- |
| **Healthcheck** | `/healthcheck` | `GET /` |
| **Users** | `/users` | `POST /register`, `POST /login`, `POST /logout`, `POST /refresh-token`, `POST /change-password`, `GET /current-user`, `PATCH /update-account`, `PATCH /avatar`, `PATCH /cover-image`, `GET /c/:username`, `GET /history` |
| **Videos** | `/videos` | `GET /`, `POST /`, `GET /:videoId`, `PATCH /:videoId`, `DELETE /:videoId`, `PATCH /toggle/publish/:videoId` |
| **Comments** | `/comments` | `GET /:videoId`, `POST /:videoId`, `PATCH /c/:commentId`, `DELETE /c/:commentId` |
| **Likes** | `/likes` | `POST /toggle/v/:videoId`, `POST /toggle/c/:commentId`, `POST /toggle/t/:tweetId`, `GET /videos` |
| **Playlists** | `/playlist` | `POST /`, `GET /:playlistId`, `PATCH /:playlistId`, `DELETE /:playlistId`, `PATCH /add/:videoId/:playlistId`, `PATCH /remove/:videoId/:playlistId`, `GET /user/:userId` |
| **Subscriptions** | `/subscriptions` | `GET /c/:channelId`, `POST /c/:channelId`, `GET /u/:subscriberId` |
| **Tweets** | `/tweets` | `POST /`, `GET /user/:userId`, `PATCH /:tweetId`, `DELETE /:tweetId` |
| **Dashboard** | `/dashboard` | `GET /stats`, `GET /videos` |

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/ayushmaheshwari24/VidTube.git](https://github.com/ayushmaheshwari24/VidTube.git)
   cd VidTube
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.sample` to `.env` and add your credentials:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   CORS_ORIGIN=*
   ACCESS_TOKEN_SECRET=your_access_token_secret
   ACCESS_TOKEN_EXPIRY=1d
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   REFRESH_TOKEN_EXPIRY=10d
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```