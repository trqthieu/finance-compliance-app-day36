# Finance Compliance App - GitHub Actions Practice

## 📋 Về Project Này

Đây là một ứng dụng **finance microservices** đơn giản được thiết kế để thực hành **GitHub Actions workflows** với các yêu cầu security compliance thực tế.

### Tính Năng
- **Backend API**: Node.js/Express API để quản lý user transactions
- **Frontend**: React app để hiển thị transaction history
- **Security**: Có sẵn dependencies và code patterns để test security scanning
- **Compliance**: Thiết kế để thực hành enterprise compliance workflows

## 🏗️ Cấu Trúc Project

```
finance-compliance-app/
├── backend/                    # Node.js API service
│   ├── src/
│   │   ├── server.js          # Express server
│   │   ├── routes/            # API routes
│   │   └── middleware/        # Auth, logging
│   ├── package.json
│   └── tests/
├── frontend/                   # React application
│   ├── src/
│   │   ├── App.js
│   │   └── components/
│   ├── package.json
│   └── public/
└── .github/
    └── workflows/             # GitHub Actions workflows (BẠN SẼ TẠO)
        ├── security-scan.yml
        ├── pr-checks.yml
        ├── deploy-prod.yml
        └── hotfix-audit.yml
```

## 🎯 Bài Tập - Tình Huống Compliance

### Yêu Cầu Từ Security Team

Bạn là DevOps engineer tại một công ty finance. Security team yêu cầu:

#### ✅ Requirement 1: Daily Security Scans
- Chạy security vulnerability scan mỗi ngày lúc 2:00 AM
- Scan cả backend và frontend dependencies
- Gửi notification nếu phát hiện HIGH/CRITICAL vulnerabilities
- Tools: `npm audit`, `snyk`, hoặc `trivy`

#### ✅ Requirement 2: Production Deployment Control
- Deploy production CHỈ được trigger từ `main` branch
- Require manual approval trước khi deploy
- Deploy phải chạy sau khi pass all security checks
- Tag mỗi production release với version number

#### ✅ Requirement 3: PR Security Checks
- Mỗi PR phải pass security scan trước khi merge
- Chạy unit tests
- Check code không có hardcoded secrets
- Require approval từ CODEOWNERS

#### ✅ Requirement 4: Emergency Hotfix Audit Trail
- Hotfix workflow có thể bypass một số checks (nhưng phải audit)
- Log chi tiết: ai deploy, khi nào, từ commit nào
- Tự động tạo incident report
- Notify security team về emergency deployment

## 🚀 Cách Bắt Đầu

### 1. Setup Project

```bash
# Clone hoặc copy project này
cd finance-compliance-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Chạy Local (Test Trước Khi Setup Workflows)

```bash
# Terminal 1 - Backend
cd backend
npm start
# API chạy tại http://localhost:3001

# Terminal 2 - Frontend
cd frontend
npm start
# App chạy tại http://localhost:3000
```

### 3. Thực Hành GitHub Workflows

Tạo 4 workflow files trong `.github/workflows/`:

#### Workflow 1: `security-scan.yml`
```yaml
# Chạy mỗi ngày lúc 2AM và khi có push vào main
# - npm audit trên backend và frontend
# - Check for high/critical vulnerabilities
# - Create issue nếu tìm thấy vulnerabilities
```

#### Workflow 2: `pr-checks.yml`
```yaml
# Chạy khi có PR vào main
# - Run tests
# - Security scan
# - Check for secrets (gitleaks hoặc trufflehog)
# - Code quality checks
```

#### Workflow 3: `deploy-production.yml`
```yaml
# Chỉ chạy trên main branch, manual trigger
# - Environment: production với protection rules
# - Require approval
# - Run full test suite
# - Security scan
# - Deploy (có thể mock bằng echo commands)
# - Create git tag với version
# - Post-deployment notification
```

#### Workflow 4: `emergency-hotfix.yml`
```yaml
# Manual trigger từ hotfix/* branches
# - Cho phép bypass một số checks nhưng LƯU AUDIT LOG
# - Deploy nhanh
# - Log: deployer, timestamp, commit, reason
# - Tạo incident report (issue hoặc file)
# - Notify security team
# - Require post-deployment review
```

## 📝 Các File Cần Tạo Thêm

### 1. CODEOWNERS
Tạo `.github/CODEOWNERS`:
```
* @your-username
/backend/ @backend-team
/frontend/ @frontend-team
```

### 2. Branch Protection Rules (GitHub Settings)
- Main branch protection
- Require PR reviews
- Require status checks
- No force push

### 3. Environment Secrets (GitHub Settings > Secrets)
```
PRODUCTION_TOKEN=dummy-token-for-deploy
SLACK_WEBHOOK=your-slack-webhook
SNYK_TOKEN=your-snyk-token (optional)
```

## 🧪 Test Scenarios

### Scenario 1: Normal Development Flow
1. Create feature branch: `feature/add-withdrawal`
2. Commit changes
3. Open PR → `pr-checks.yml` runs
4. Merge to main after approval
5. Manual trigger `deploy-production.yml`

### Scenario 2: Security Vulnerability Found
1. Daily scan finds vulnerability
2. Issue được tạo tự động
3. Developer fix bằng `npm update`
4. PR với fix phải pass security checks

### Scenario 3: Emergency Hotfix
1. Production có critical bug
2. Create hotfix branch: `hotfix/fix-auth-bypass`
3. Trigger `emergency-hotfix.yml`
4. Review audit trail sau khi deploy

## 📚 Learning Objectives

Sau khi hoàn thành bài tập, bạn sẽ hiểu:

- ✅ Cách thiết lập **scheduled workflows** cho security scanning
- ✅ Cách implement **environment protection rules**
- ✅ Cách tạo **audit trails** trong CI/CD
- ✅ Cách balance giữa **security** và **speed** trong emergency
- ✅ Cách sử dụng **GitHub Actions context** để log metadata
- ✅ Cách integrate **manual approval** vào deployment pipeline

## 🔧 Tips

1. **Start simple**: Tạo basic workflow trước, sau đó thêm features
2. **Test locally**: Dùng `act` để test workflows locally
3. **Use matrix**: Test trên multiple Node versions
4. **Mock deployments**: Dùng `echo` commands thay vì deploy thật
5. **Check syntax**: Dùng YAML linter hoặc GitHub's workflow editor

## 📖 Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)
- [Using environments for deployment](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)

---

**Happy Learning! 🚀**

Nếu có câu hỏi về bài tập, hãy tham khảo `day36/lesson-day36.md` hoặc GitHub Actions docs.
