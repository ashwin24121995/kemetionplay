# Deployment Guide for Kemetion Play

This guide provides step-by-step instructions to deploy Kemetion Play on Railway.

## Prerequisites

- GitHub account with the repository pushed
- Railway account (free tier available)
- MySQL database (Railway provides this)

## Step 1: Prepare GitHub Repository

1. **Initialize Git** (if not already done)
   ```bash
   cd kemetionplay
   git init
   git add .
   git commit -m "Initial commit: Kemetion Play MVP"
   ```

2. **Create GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Create repository named `kemetionplay`
   - Do NOT initialize with README (we already have one)

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/kemetionplay.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Set Up Railway Project

1. **Go to Railway**
   - Visit [railway.app](https://railway.app)
   - Sign up or log in

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Authorize Railway to access your GitHub account
   - Select the `kemetionplay` repository

3. **Add MySQL Database**
   - In your Railway project, click "Add Service"
   - Select "MySQL"
   - Railway will automatically create a MySQL database

## Step 3: Configure Environment Variables

1. **In Railway Dashboard**
   - Go to your project
   - Click on the Node.js service
   - Go to "Variables" tab

2. **Add the following variables**
   ```
   NODE_ENV=production
   PORT=3000
   SESSION_SECRET=your-random-secret-key-here-min-32-chars
   ```

3. **Get MySQL Credentials**
   - Click on the MySQL service
   - Go to "Connect" tab
   - Copy the connection details

4. **Add Database Variables**
   ```
   DB_HOST=<host from MySQL service>
   DB_PORT=<port from MySQL service>
   DB_USER=<user from MySQL service>
   DB_PASSWORD=<password from MySQL service>
   DB_NAME=kemetionplay
   ```

   **Example:**
   ```
   DB_HOST=containers-us-west-123.railway.app
   DB_PORT=7890
   DB_USER=root
   DB_PASSWORD=abc123xyz789
   DB_NAME=kemetionplay
   ```

## Step 4: Initialize Database

1. **Connect to Railway Console**
   - In Railway, click on your Node.js service
   - Click "Connect" tab
   - Use the provided shell command to connect

2. **Run Database Initialization**
   ```bash
   npm run init-db
   ```

   This will create all necessary tables:
   - users
   - modules
   - quizzes
   - questions
   - quiz_responses
   - user_progress
   - forum_posts

3. **Seed Sample Data** (Optional)
   You can manually add sample modules via the database or through the application.

## Step 5: Deploy

1. **Trigger Deployment**
   - Railway automatically deploys when you push to GitHub
   - You can also manually trigger from the Railway dashboard
   - Click "Deploy" button

2. **Monitor Deployment**
   - Watch the build logs in Railway dashboard
   - Deployment typically takes 2-5 minutes

3. **Get Your URL**
   - Once deployed, Railway provides a public URL
   - Example: `https://kemetionplay-production.up.railway.app`
   - This is your live application URL

## Step 6: Connect Custom Domain

1. **In Railway Dashboard**
   - Go to your Node.js service
   - Click "Settings"
   - Scroll to "Domains"
   - Click "Add Domain"

2. **Add Your Domain**
   - Enter your domain (e.g., `kemetionplay.com`)
   - Railway will provide DNS records

3. **Update DNS Records**
   - Go to your domain registrar
   - Add the DNS records provided by Railway
   - Wait for DNS propagation (usually 24 hours)

## Step 7: Verify Deployment

1. **Test the Application**
   - Visit your deployed URL
   - Test user registration
   - Test module access
   - Test quiz functionality
   - Test forum features

2. **Check Logs**
   - In Railway, click "Logs" tab
   - Monitor for any errors
   - Verify database connections are working

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED
```
**Solution**: Verify DB credentials in environment variables match MySQL service

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Railway automatically assigns PORT, ensure it's set to 3000

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: Ensure `npm install` ran successfully. Check `package.json` and `node_modules`

### Database Tables Not Created
**Solution**: Run `npm run init-db` again in Railway console

### Deployment Stuck
**Solution**: 
1. Check build logs for errors
2. Ensure all environment variables are set
3. Try manual redeploy from Railway dashboard

## Maintenance

### Regular Backups
- Railway provides automated backups for MySQL
- Configure backup retention in MySQL service settings

### Monitoring
- Monitor application logs regularly
- Set up error alerts if available
- Check database performance metrics

### Updates
1. Make changes locally
2. Test thoroughly
3. Commit and push to GitHub
4. Railway automatically redeploys

## Scaling

### Increase Resources (if needed)
- Go to Node.js service settings
- Increase RAM/CPU allocation
- Restart service

### Database Optimization
- Monitor query performance
- Add indexes for frequently searched fields
- Archive old forum posts if needed

## Security Best Practices

1. **Environment Variables**
   - Never commit `.env` file
   - Use strong SESSION_SECRET
   - Rotate secrets periodically

2. **Database**
   - Use strong DB_PASSWORD
   - Limit database access to Railway services only
   - Enable SSL for database connections

3. **HTTPS**
   - Railway provides free SSL certificates
   - All traffic is automatically HTTPS

4. **Rate Limiting**
   - Consider adding rate limiting middleware
   - Prevent brute force attacks on login

## Performance Optimization

1. **Caching**
   - Add Redis for session caching
   - Cache frequently accessed modules

2. **Database Queries**
   - Add indexes on frequently queried columns
   - Use connection pooling

3. **Frontend**
   - Minify CSS and JavaScript
   - Compress images
   - Use CDN for static assets

## Support

For Railway-specific issues:
- Visit [Railway Docs](https://docs.railway.app)
- Check [Railway Status](https://status.railway.app)
- Contact Railway support

For Kemetion Play issues:
- Email: support@kemetionplay.com
- Check GitHub issues
- Review application logs

---

**Deployment Complete!** Your Kemetion Play instance is now live on Railway.
