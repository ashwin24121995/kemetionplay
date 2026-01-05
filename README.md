# Kemetion Play - Fantasy Cricket Educational Platform

An advanced, free educational platform for learning fantasy cricket concepts. Built with Node.js, Express, MySQL, and EJS.

## Features

- **📚 Comprehensive Learning Modules** - Structured curriculum from beginner to advanced
- **🎯 Interactive Quizzes** - Test knowledge with instant feedback and explanations
- **👥 Community Forum** - Connect with other learners and share insights
- **📊 Progress Tracking** - Monitor your learning journey with detailed analytics
- **🔒 Privacy-First** - Minimal data collection, local storage for progress
- **💯 100% Free** - All content is completely free to access

## Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript with EJS templating
- **Database**: MySQL
- **Authentication**: Passport.js (local strategy)
- **Deployment**: Railway

## Prerequisites

- Node.js >= 14.0.0
- MySQL >= 5.7
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/kemetionplay.git
   cd kemetionplay
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=kemetionplay
   DB_PORT=3306
   PORT=3000
   NODE_ENV=development
   SESSION_SECRET=your_secret_key
   ```

4. **Initialize the database**
   ```bash
   npm run init-db
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## Project Structure

```
kemetionplay/
├── config/              # Configuration files
│   ├── db.js           # Database connection
│   └── init-db.js      # Database initialization script
├── controllers/         # Request handlers
│   ├── authController.js
│   ├── moduleController.js
│   └── forumController.js
├── models/              # Database models
│   ├── User.js
│   ├── Module.js
│   ├── Quiz.js
│   ├── Progress.js
│   └── Forum.js
├── middleware/          # Custom middleware
│   └── auth.js
├── public/              # Static assets
│   ├── css/
│   │   └── style.css
│   └── js/
├── routes/              # API and web routes
│   ├── index.js
│   ├── auth.js
│   ├── modules.js
│   └── forum.js
├── views/               # EJS templates
│   ├── partials/        # Reusable components
│   ├── modules/
│   ├── forum/
│   ├── auth/
│   └── ...
├── .env                 # Environment variables
├── .gitignore
├── package.json
└── server.js            # Main application file
```

## Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email
- `password_hash` - Hashed password
- `google_id` - Google OAuth ID (optional)
- `is_18_plus` - Age verification
- `region` - User's region
- `created_at` - Account creation timestamp
- `last_login` - Last login timestamp

### Modules Table
- `id` - Primary key
- `title` - Module title
- `description` - Module description
- `content` - Full module content (Markdown)
- `difficulty` - Beginner/Intermediate/Advanced
- `order` - Display order

### Quizzes & Questions
- Quiz linked to modules
- Questions with multiple choice options
- Correct answer index and explanations

### User Progress
- Tracks module completion status
- Stores quiz scores
- Timestamps for updates

### Forum Posts
- Top-level posts and replies
- User-linked with timestamps
- Full-text searchable

## API Endpoints

### Authentication
- `GET /auth/register` - Registration page
- `POST /auth/register` - Create new account
- `GET /auth/login` - Login page
- `POST /auth/login` - Authenticate user
- `GET /auth/logout` - Logout user
- `GET /auth/profile` - User profile

### Modules
- `GET /modules` - List all modules
- `GET /modules/:id` - View module detail
- `GET /modules/:moduleId/quiz` - View quiz
- `POST /modules/:moduleId/quiz/:quizId/submit` - Submit quiz
- `GET /modules/api/progress` - Get user progress

### Forum
- `GET /forum` - Forum home page
- `GET /forum/search` - Search posts
- `GET /forum/:id` - View thread
- `GET /forum/new` - New post form
- `POST /forum/new` - Create post
- `POST /forum/:parentPostId/reply` - Reply to post
- `DELETE /forum/:id` - Delete post

### Pages
- `GET /` - Homepage
- `GET /dashboard` - User dashboard
- `GET /about` - About page
- `GET /privacy` - Privacy policy
- `GET /terms` - Terms of use
- `GET /fair-play` - Fair play guidelines
- `GET /compliance` - Compliance info
- `GET /contact` - Contact page

## Deployment on Railway

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/kemetionplay.git
   git push -u origin main
   ```

2. **Create Railway Project**
   - Go to [railway.app](https://railway.app)
   - Create new project
   - Connect GitHub repository
   - Add MySQL database service

3. **Configure Environment Variables**
   - Set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` from Railway MySQL service
   - Set `PORT=3000`
   - Set `NODE_ENV=production`
   - Set `SESSION_SECRET` to a secure random string

4. **Deploy**
   - Railway will automatically detect `package.json`
   - Run `npm run init-db` in Railway console to initialize database
   - Application will be live at the provided URL

## Compliance & Policies

- **Age Requirement**: 18+ only
- **Regional Restrictions**: Not available in Assam, Andhra Pradesh, Odisha, Telangana, Nagaland, Sikkim, Tamil Nadu, Meghalaya
- **Educational Only**: No contests, no financial transactions
- **Privacy First**: Minimal data collection, local storage for progress
- **Fair Play**: No collusion, no insider information, respectful community

See [Fair Play Guidelines](/views/fair-play.ejs) and [Compliance Policy](/views/compliance.ejs) for details.

## Contributing

We welcome feedback and contributions! Please:
1. Report bugs via the Contact page
2. Suggest features via email
3. Follow our community guidelines

## Support

For support, contact: **support@kemetionplay.com**

## License

MIT License - See LICENSE file for details

## Disclaimer

This platform is for educational purposes only. Users are responsible for following applicable laws and platform policies when using fantasy cricket services elsewhere.

---

**Kemetion Play** - Empowering learners with fantasy cricket education
