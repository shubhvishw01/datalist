# React Posts App

This is a small React (Vite) project that implements the task you provided:
- Fetch posts from https://jsonplaceholder.typicode.com/posts
- Show 6 cards per page with pagination and page number navigation
- Remove a card by clicking the red ✕, view stays showing 6 items (items shift from next pages)
- Toggle between two card views
- 'We're Listening' button opens a feedback form (validated, reset on submit)
- Shows `Loading...` for 5 seconds on startup
- Uses React Context to store application state

## Run locally

1. Install dependencies:
```bash
cd react-posts-app
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build:
```bash
npm run build
```

## How to push to GitHub

1. Create a new repo on GitHub (no README, no .gitignore).
2. In your project folder:
```bash
git init
git add .
git commit -m "Initial commit - React Posts App"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Replace `<your-username>/<your-repo>` with your GitHub details.

-- End of README
