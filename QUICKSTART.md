# 🚀 Quick Start Guide

## Prerequisites

- Node.js 16+ installed
- npm or yarn
- Git
- GitHub account (for Actions practice)

## Step 1: Setup Project

```bash
cd finance-compliance-app

# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Step 2: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd ../frontend
npm install
```

## Step 3: Start Development Servers

### Terminal 1 - Backend
```bash
cd backend
npm start
```

Server runs on: `http://localhost:3001`

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

App runs on: `http://localhost:3000`

## Step 4: Test the Application

1. Open `http://localhost:3000` in your browser
2. Login with demo credentials:
   - Username: `admin` / Password: `admin123`
   - Or Username: `user` / Password: `user123`
3. Try creating a transaction
4. Check the transaction list

## Step 5: Run Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Step 6: Check for Security Vulnerabilities

### Backend
```bash
cd backend
npm audit
```

### Frontend
```bash
cd frontend
npm audit
```

## Step 7: Initialize Git Repository (if needed)

```bash
# In the project root
git init
git add .
git commit -m "Initial commit: Finance Compliance App"

# Create GitHub repository and push
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## Step 8: Start Workflow Exercises

Now you're ready to create GitHub Actions workflows! Follow the exercises in `README.md`.

### Workflow Files to Create

1. `.github/workflows/security-scan.yml` - Daily security scanning
2. `.github/workflows/pr-checks.yml` - Pull request validation
3. `.github/workflows/deploy-production.yml` - Production deployment
4. `.github/workflows/emergency-hotfix.yml` - Emergency deployment with audit

## API Endpoints Reference

### Health Check
```
GET /health
```

### Authentication
```
POST /api/auth/login
POST /api/auth/register
GET /api/auth/verify
```

### Transactions (Requires Auth)
```
GET /api/transactions
GET /api/transactions/:id
POST /api/transactions
DELETE /api/transactions/:id
GET /api/transactions/stats/summary
```

## Demo Credentials

| Username | Password   | Description |
|----------|------------|-------------|
| admin    | admin123   | Admin user  |
| user     | user123    | Regular user|

## Testing Authentication

### Get Token
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

### Use Token
```bash
curl http://localhost:3001/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### Backend won't start
- Check if port 3001 is already in use
- Verify `.env` file exists
- Check Node.js version: `node --version`

### Frontend won't start
- Check if port 3000 is already in use
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check React Scripts version

### Tests failing
- Ensure all dependencies are installed
- Check for TypeScript errors
- Run `npm install` again

### Connection errors
- Ensure backend is running first
- Check API URL in frontend `.env` file
- Verify CORS is enabled in backend

## Next Steps

1. Read the main `README.md` for exercise instructions
2. Check `day36/lesson-day36.md` for theoretical background
3. Start with Workflow 1: Security Scan
4. Move to PR Checks, then Production Deploy, then Emergency Hotfix

---

**Happy coding! 🎉**

Need help? Check the full README or GitHub Actions documentation.
