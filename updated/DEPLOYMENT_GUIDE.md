# TailCity Deployment Guide

## Production Deployment

### Prerequisites
- Git repository setup
- Vercel account (for frontend)
- Heroku account (for backend)
- MySQL database (RDS or similar)

### Frontend Deployment on Vercel

#### 1. Push to GitHub
\`\`\`bash
git add .
git commit -m "Ready for production"
git push origin main
\`\`\`

#### 2. Deploy to Vercel
- Go to https://vercel.com
- Click "Import Project"
- Select your GitHub repository
- Set environment variables:
  \`\`\`
  VITE_API_URL=https://your-backend-url.com/api
  \`\`\`
- Click Deploy

#### 3. Configure Custom Domain
- Go to Vercel project settings
- Add your custom domain

### Backend Deployment on Heroku

#### 1. Install Heroku CLI
\`\`\`bash
brew tap heroku/brew && brew install heroku
# or download from heroku.com/cli
\`\`\`

#### 2. Create Heroku App
\`\`\`bash
heroku login
heroku create your-app-name
\`\`\`

#### 3. Set Environment Variables
\`\`\`bash
heroku config:set DB_HOST=your_rds_host
heroku config:set DB_USER=admin
heroku config:set DB_PASSWORD=your_password
heroku config:set DB_NAME=tailcity
heroku config:set JWT_SECRET=your_secret_key
heroku config:set FRONTEND_URL=https://your-frontend-url.com
\`\`\`

#### 4. Setup MySQL Database
Use Amazon RDS or similar service:
- Create MySQL instance
- Run database.sql on the instance
- Update DB_HOST in Heroku config

#### 5. Deploy
\`\`\`bash
git push heroku main
\`\`\`

### Database Setup on AWS RDS

#### 1. Create RDS Instance
- Go to AWS Console
- RDS → Create Database
- Engine: MySQL 8.0
- Instance class: db.t3.micro (free tier)
- Allocated storage: 20GB

#### 2. Configure Security
- Security group: Allow inbound on port 3306
- Publicly accessible: Yes

#### 3. Initialize Database
\`\`\`bash
mysql -h your-rds-endpoint -u admin -p < database.sql
\`\`\`

### SSL Certificate Setup

#### Frontend SSL (Automatic with Vercel)
- Vercel automatically provides SSL

#### Backend SSL (Let's Encrypt)
\`\`\`bash
# Using certbot
sudo certbot certonly --standalone -d your-domain.com

# Update Node.js to use certificate
# See: https://nodejs.org/en/docs/guides/nodejs-https-request-client/
\`\`\`

### Performance Optimization

#### Frontend
- Enable Vercel Edge Functions
- Setup caching headers
- Use image optimization

#### Backend
- Enable database query caching
- Setup CDN for static files
- Use connection pooling

### Monitoring & Logging

#### Frontend (Vercel)
- Automatic error reporting
- Performance analytics built-in

#### Backend (Heroku)
\`\`\`bash
# View logs
heroku logs --tail

# Setup logging addon
heroku addons:create logentries
\`\``\`

### Backup Strategy

#### Database Backups
\`\`\`bash
# Automated backups on RDS
# Enable automatic backups in RDS console
# Retention period: 30 days

# Manual backup
mysqldump -h your-rds-endpoint -u admin -p tailcity > backup.sql
\`\``\`

### CI/CD Pipeline Setup

#### GitHub Actions
Create `.github/workflows/deploy.yml`:
\`\`\`yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: your-app-name
          heroku_email: your-email@example.com
\`\``\`

### Scaling

#### Horizontal Scaling
- Frontend: Automatic with Vercel
- Backend: Upgrade Heroku dynos

#### Vertical Scaling
- Database: Upgrade RDS instance
- Cache layer: Add Redis

### Security Checklist

- [ ] Change all default passwords
- [ ] Enable HTTPS everywhere
- [ ] Setup firewall rules
- [ ] Enable database encryption
- [ ] Regular security audits
- [ ] Implement rate limiting
- [ ] Setup DDoS protection
- [ ] Enable 2FA on accounts
- [ ] Regular backups
- [ ] Monitor error logs

### Troubleshooting

#### Heroku Deployment Fails
- Check logs: \`heroku logs --tail\`
- Verify Procfile exists
- Check environment variables

#### Database Connection Issues
- Verify RDS security group
- Check database credentials
- Ensure database is public

#### Performance Issues
- Check database indexes
- Enable caching
- Upgrade dynos

### Post-Deployment

1. Test all features
2. Monitor error logs
3. Setup alerts
4. Create runbook
5. Document procedures
6. Train team

\`\`\`
