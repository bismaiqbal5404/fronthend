# Troubleshooting Guide

## Common Issues and Solutions

### Backend Issues

#### 1. MySQL Connection Error
**Error:** "connect ECONNREFUSED 127.0.0.1:3306"

**Solution:**
- Ensure MySQL is running
- Check database credentials in .env
- Verify database exists
\`\`\`bash
mysql -u root -p
SHOW DATABASES;
\`\``\`

#### 2. Port Already in Use
**Error:** "Error: listen EADDRINUSE: address already in use :::5000"

**Solution:**
- Change PORT in .env to different number (e.g., 5001)
- Or kill process using port:
\`\`\`bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
\`\``\`

#### 3. JWT Token Error
**Error:** "Invalid token" or "Token expired"

**Solution:**
- Clear localStorage in browser
- Re-login to get new token
- Ensure JWT_SECRET is same in server

#### 4. CORS Error
**Error:** "Access to XMLHttpRequest blocked by CORS policy"

**Solution:**
- Ensure backend is running
- Check FRONTEND_URL in .env
- Clear browser cache
- Try different browser

### Frontend Issues

#### 1. API Connection Error
**Error:** "Failed to fetch" or "Cannot reach API"

**Solution:**
- Verify backend is running: http://localhost:5000
- Check VITE_API_URL in .env.local
- Ensure frontend and backend are on same ports

#### 2. Build Error
**Error:** "npm run build fails"

**Solution:**
\`\`\`bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
\`\``\`

#### 3. Dev Server Won't Start
**Error:** "EADDRINUSE: address already in use"

**Solution:**
- Change Vite port in vite.config.ts
- Or kill process on port 3000

### Database Issues

#### 1. Database Not Initialized
**Error:** "Table doesn't exist"

**Solution:**
\`\`\`bash
cd backend
node init-db.js
\`\``\`

#### 2. MySQL Password Error
**Error:** "Access denied for user"

**Solution:**
- Check password in .env
- Reset MySQL root password
- Use correct database user

#### 3. Slow Queries
**Performance Issue:** API calls are slow

**Solution:**
- Check indexes exist
- Run: \`OPTIMIZE TABLE table_name;\`
- Monitor query performance

### Authentication Issues

#### 1. Can't Login
**Error:** "Invalid email or password"

**Solution:**
- Verify user exists in database
- Check email spelling
- Reset password (implement password reset flow)

#### 2. Token Not Sent
**Error:** "No token provided"

**Solution:**
- Ensure localStorage has authToken
- Check token format in Authorization header
- Verify JWT_SECRET matches

### Checkout Issues

#### 1. Order Not Creating
**Error:** "Failed to create order"

**Solution:**
- Ensure cart has items
- Check all required fields filled
- Verify user is logged in

#### 2. Cart Not Persisting
**Error:** "Cart items disappear"

**Solution:**
- Check localStorage is enabled
- Clear and re-login
- Check browser privacy settings

## Performance Troubleshooting

### Slow API Responses
1. Check server logs
2. Monitor database queries
3. Check for N+1 queries
4. Verify indexes exist
5. Consider adding caching

### Memory Leaks
1. Check for setInterval/setTimeout without cleanup
2. Monitor Node.js memory usage
3. Restart server if memory too high
4. Review event listeners

### High CPU Usage
1. Check for infinite loops
2. Monitor database queries
3. Check for heavy computations
4. Review background processes

## Deployment Troubleshooting

### Heroku Deployment Issues

#### 1. App Won't Deploy
\`\`\`bash
# Check logs
heroku logs --tail

# Redeploy
git push heroku main
\`\``\`

#### 2. Database Connection Failed
- Verify DATABASE_URL is set
- Check database credentials
- Ensure database is accessible

#### 3. Node Modules Not Installing
\`\`\`bash
# Clear cache and reinstall
npm cache clean --force
git push heroku main --force
\`\``\`

### Vercel Deployment Issues

#### 1. Build Fails
- Check build command
- Verify environment variables
- Check for TypeScript errors

#### 2. API Calls Fail
- Verify VITE_API_URL is correct
- Check CORS headers
- Ensure backend is accessible

## Getting Help

### Debug Mode

#### Enable Debug Logging
\`\`\`bash
# Backend
DEBUG=* npm run dev

# Frontend
VITE_DEBUG=true npm run dev
\`\``\`

### Check Logs

\`\`\`bash
# Backend error logs
tail -f backend/error.log

# Browser console
F12 -> Console tab

# Network tab for API calls
F12 -> Network tab
\`\``\`

### Common Debug Steps

1. Check browser console for errors
2. Check server logs
3. Check network requests (F12)
4. Verify data in database
5. Clear cache and reload
6. Try incognito window

## Still Stuck?

1. Check documentation files
2. Search GitHub issues
3. Create detailed bug report
4. Include error messages and logs
5. Describe reproduction steps

\`\`\`
