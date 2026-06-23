# CodeAlpha Social Media Platform

A complete, production-ready social media platform built for developers to connect, share code, discuss ideas, and grow their professional network.

## Features

- **Authentication**: Secure JWT-based register/login/logout with bcrypt password hashing
- **User Profiles**: Avatar, bio, followers/following lists with follow/unfollow functionality
- **Posts**: Create, edit, delete posts with image support (base64 upload)
- **Comments**: Add and delete comments on posts
- **Likes**: Like/unlike posts with real-time counter
- **Social Feed**: Personalized feed showing posts from followed users
- **User Discovery**: Browse and search all developers on the platform
- **Protected Routes**: Auth-guarded pages with automatic redirects
- **Responsive Design**: Mobile-first UI with Tailwind CSS

## Tech Stack

### Frontend
- React 18 + TypeScript
- React Router DOM
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP client)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- Helmet (security headers)
- CORS (cross-origin requests)
- Express Validator (input validation)

## Project Structure

```
├── server/                          # Backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js        # Auth logic (register, login, me)
│   │   ├── userController.js        # User profile, follow/unfollow
│   │   └── postController.js        # Post CRUD, likes, comments, feed
│   ├── middleware/
│   │   ├── auth.js                  # JWT protect middleware
│   │   ├── asyncHandler.js          # Async error wrapper
│   │   ├── errorHandler.js          # Global error handler
│   │   └── validation.js            # Request validation
│   ├── models/
│   │   ├── User.js                  # User schema (username, email, password, bio, followers, following)
│   │   └── Post.js                  # Post schema (user, content, image, likes, comments)
│   ├── routes/
│   │   ├── auth.js                  # /api/auth/* routes
│   │   ├── users.js                 # /api/users/* routes
│   │   └── posts.js                 # /api/posts/* routes
│   ├── server.js                    # Express app entry point
│   └── .env                         # Backend environment variables
├── src/                             # Frontend
│   ├── components/
│   │   ├── Navbar.tsx               # Navigation bar
│   │   ├── PostCard.tsx             # Post component with like/comment/edit/delete
│   │   └── ProtectedRoute.tsx       # Auth route guard
│   ├── contexts/
│   │   └── AuthContext.tsx          # Global auth state & token management
│   ├── pages/
│   │   ├── LandingPage.tsx          # Hero, Features, Stats, Testimonials, CTA, Footer
│   │   ├── LoginPage.tsx            # Login form
│   │   ├── RegisterPage.tsx         # Registration form
│   │   ├── FeedPage.tsx             # Create post + feed
│   │   ├── UsersPage.tsx            # Discover & follow users
│   │   └── ProfilePage.tsx          # Profile with posts/followers/following tabs
│   ├── services/
│   │   └── api.ts                   # Axios API client with auth interceptors
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   └── App.tsx                      # Router with protected routes
├── vite.config.ts                   # Vite config with API proxy
├── tailwind.config.js               # Tailwind configuration
└── package.json                     # Dependencies & scripts
```

## API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/register` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/me` | Get current user | Yes |

### User Routes (`/api/users`)
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| GET | `/` | Get all users | Yes |
| GET | `/:id` | Get user profile | Yes |
| PUT | `/profile` | Update profile | Yes |
| POST | `/:id/follow` | Follow user | Yes |
| POST | `/:id/unfollow` | Unfollow user | Yes |
| GET | `/:id/followers` | Get followers list | Yes |
| GET | `/:id/following` | Get following list | Yes |

### Post Routes (`/api/posts`)
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/` | Create post | Yes |
| GET | `/feed` | Get personalized feed | Yes |
| GET | `/` | Get all posts | Yes |
| GET | `/user/:id` | Get user's posts | Yes |
| GET | `/:id` | Get single post | Yes |
| PUT | `/:id` | Update post | Yes |
| DELETE | `/:id` | Delete post | Yes |
| POST | `/:id/like` | Like/unlike post | Yes |
| POST | `/:id/comments` | Add comment | Yes |
| DELETE | `/:id/comments/:commentId` | Delete comment | Yes |

## Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Database Schema

### User
```javascript
{
  username: String (required, unique, 3-30 chars),
  email: String (required, unique),
  password: String (required, hashed, 6+ chars),
  avatar: String,
  bio: String (max 500 chars),
  followers: [ObjectId] (ref: User),
  following: [ObjectId] (ref: User),
  createdAt: Date
}
```

### Post
```javascript
{
  user: ObjectId (ref: User, required),
  content: String (required, max 2000 chars),
  image: String,
  likes: [ObjectId] (ref: User),
  comments: [{
    user: ObjectId (ref: User),
    text: String (required, max 1000 chars),
    createdAt: Date
  }],
  createdAt: Date
}
```

## Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud)

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd codealpha-social
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create `server/.env`:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
MONGODB_URI=mongodb://localhost:27017/codealpha_social
```

Create `.env` in root (frontend):
```env
# Vite dev server proxy handles API requests
```

## Running the Application

### Development Mode

1. **Start the backend server**
```bash
node server/server.js
```
Server runs on `http://localhost:5000`

2. **Start the frontend dev server**
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`

The Vite dev server proxies API requests to the backend automatically.

### Production Build

```bash
npm run build
```

Builds the frontend to the `dist/` directory.

## Authentication Flow

1. User registers with username, email, and password
2. Backend hashes password with bcrypt and stores user
3. Backend returns JWT token and user data
4. Frontend stores token in `localStorage`
5. Axios interceptor adds `Authorization: Bearer <token>` to all requests
6. `AuthContext` manages global auth state and auto-validates token on refresh
7. `ProtectedRoute` component guards authenticated pages

## Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Signed, 30-day expiration
- **Helmet**: Security headers (XSS, clickjacking protection)
- **CORS**: Configured cross-origin policy
- **Input Validation**: Express Validator for all routes
- **Error Handling**: Sanitized error responses without stack traces
- **Auth Middleware**: Route-level protection with token verification

## Pages

### Landing Page
- Hero section with CTA
- Features grid (Share, Engage, Follow, Discover)
- Statistics section
- User testimonials
- Call-to-action banner
- Footer

### Authentication
- Login page with form validation
- Register page with username, email, password
- Automatic redirect after auth

### Feed
- Create post with text and image upload
- Personalized feed from followed users
- Like, comment, edit, delete on each post

### Users
- Searchable list of all developers
- Follow/unfollow buttons
- Navigate to user profiles

### Profile
- User info, avatar, bio
- Post count, followers, following
- Edit bio (own profile only)
- Follow/unfollow button (other profiles)
- Posts / Followers / Following tabs

## License

MIT License
