# dsa-website

## Getting Started


1. **Open a terminal in the folder where you want the project to be**:

2. **Clone the repository** (from the root of the project):

   ```bash
   git clone https://github.com/yaozay/dsa-website.git
   cd dsa-website
   ```

3. **Make sure you are in main branch**:

   ```bash
   git checkout main
   ```

4. **Install dependencies** (from the root of the project):

   ```bash
   npm install
   ```
5. **Run locally**

   ```bash
   npm run dev
   ```

---

## Daily Workflow

### Starting Work

Always make sure you’re up to date before creating a new branch:

```bash
git checkout main
git pull origin main            # get the latest changes
git checkout -b feature/your-task   # create a new branch
```

### After Finishing Your Work

Before committing, make sure your code runs without errors.

```bash
git add .
git commit -m "Describe what you did"
git push origin feature/your-task
```

Then open a **Pull Request** on GitHub to merge your branch into `main`.

