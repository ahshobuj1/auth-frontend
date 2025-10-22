# 🚀 Fresh Project Setup (from Template)

## Steps to create a clean project from template:

```bash
# 1. Clone the template repo
git clone https://github.com/username/project-template.git scapesync-frontend

# 2. Go inside project
cd project

# 3. Remove old git history
rm -rf .git

# 4. Delete old lock file
rm package-lock.json

# 5. Update package.json name manually:
#    "name": "my-frontend"

# 6. Install fresh dependencies
npm install

# 7. Initialize new git repo
git init
git add .
git commit -m "Initial commit - your-frontend"

# 8. Connect to new GitHub repo (create empty repo first)
git remote add origin https://github.com/your-username/scapesync-frontend.git
git branch -M main
git push -u origin main
```
