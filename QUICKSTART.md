# Quick Start Guide - Kemetion Play

Get Kemetion Play running in 5 minutes!

## Local Development (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Database
Create a MySQL database and update `.env`:
```bash
cp .env.example .env
# Edit .env with your MySQL credentials
```

### 3. Initialize Database
```bash
npm run init-db
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Open Browser
Visit `http://localhost:3000`

---

## Deploy to Railway (10 minutes)

### 1. Push to GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Create Railway Project
- Go to [railway.app](https://railway.app)
- Click "New Project"
- Select "Deploy from GitHub"
- Connect your `kemetionplay` repository

### 3. Add MySQL Database
- Click "Add Service"
- Select "MySQL"

### 4. Set Environment Variables
In Railway dashboard, add:
```
NODE_ENV=production
PORT=3000
SESSION_SECRET=your-secret-key-here
DB_HOST=<from MySQL>
DB_PORT=<from MySQL>
DB_USER=<from MySQL>
DB_PASSWORD=<from MySQL>
DB_NAME=kemetionplay
```

### 5. Initialize Database
In Railway console:
```bash
npm run init-db
```

### 6. Deploy
Railway automatically deploys. Your app is live!

---

## Test the Application

### Create an Account
1. Click "Register"
2. Fill in details (not from restricted regions)
3. Confirm you're 18+

### View Modules
1. Click "Modules"
2. Browse available learning content

### Take a Quiz
1. Select a module
2. Click "Start Quiz"
3. Answer questions
4. View results

### Join Forum
1. Click "Forum"
2. Create a new discussion
3. Reply to posts

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Database Connection Error
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Can't Connect to Railway Database
- Verify environment variables are set correctly
- Check MySQL service is running in Railway
- Run `npm run init-db` again

---

## Next Steps

1. **Add Content**
   - Add modules to database
   - Create quizzes with questions

2. **Customize**
   - Update branding in header/footer
   - Modify CSS in `public/css/style.css`
   - Add your logo

3. **Monitor**
   - Check application logs
   - Monitor database performance
   - Set up error alerts

4. **Scale**
   - Add more modules
   - Optimize database queries
   - Increase server resources if needed

---

## Support

- **Documentation**: See README.md
- **Deployment Help**: See DEPLOYMENT.md
- **Issues**: Check GitHub issues
- **Contact**: support@kemetionplay.com

---

**You're all set!** 🚀 Kemetion Play is now running.
