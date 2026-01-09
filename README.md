# Blog App

A modern blog application built with React, TypeScript, Redux, and Supabase.

## Features

- User authentication (register, login, logout)
- Create, read, update, and delete blog posts
- Pagination for blog listings
- Protected routes
- Responsive design

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **State Management**: Redux Toolkit
- **Backend**: Supabase (PostgreSQL)
- **Routing**: React Router v7
- **Styling**: CSS3

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A Supabase account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd blog-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your Supabase project dashboard, go to **SQL Editor**
3. Run the following SQL to create the blogs table:

```sql
-- Create blogs table
CREATE TABLE blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view all blogs"
  ON blogs FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own blogs"
  ON blogs FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own blogs"
  ON blogs FOR UPDATE
  USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own blogs"
  ON blogs FOR DELETE
  USING (auth.uid() = author_id);
```

4. Go to **Settings** → **API** in your Supabase dashboard
5. Copy your **Project URL** and **anon/public** API key

### 4. Configure Environment Variables

1. Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

2. Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 5. Disable Email Confirmation (Optional)

To disable email confirmation for easier testing:

1. Go to your Supabase dashboard
2. Navigate to **Authentication** → **Settings**
3. Under **Auth Providers** → **Email**, disable "Confirm email"

### 6. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Deploy to Netlify

1. Install Netlify CLI:

```bash
npm install -g netlify-cli
```

2. Build the project:

```bash
npm run build
```

3. Deploy:

```bash
netlify deploy --prod
```

4. Add environment variables in Netlify dashboard

### Deploy to GitHub Pages

1. Add to `vite.config.ts`:

```typescript
base: '/blog-app/',
```

2. Build:

```bash
npm run build
```

3. Deploy using GitHub Actions or push to `gh-pages` branch

## Project Structure

```
blog-app/
├── src/
│   ├── app/
│   │   └── store.ts              # Redux store configuration
│   ├── components/
│   │   └── PrivateRoute.tsx      # Protected route component
│   ├── features/
│   │   ├── auth/
│   │   │   └── authSlice.ts      # Auth state management
│   │   ├── blogs/
│   │   │   └── blogSlice.ts      # Blog state management
│   │   ├── auth.ts               # Auth API functions
│   │   └── blog.ts               # Blog API functions
│   ├── lib/
│   │   └── supabase.ts           # Supabase client
│   ├── pages/
│   │   ├── Login.tsx             # Login page
│   │   ├── Register.tsx          # Registration page
│   │   ├── BlogList.tsx          # Blog listing with pagination
│   │   ├── CreateBlog.tsx        # Create blog page
│   │   └── EditBlog.tsx          # Edit blog page
│   ├── App.tsx                   # Main app component with routing
│   └── main.tsx                  # App entry point
├── .env.example                  # Environment variables template
└── package.json
```

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **View Blogs**: See all blogs at `/blogs` with pagination
4. **Create Blog**: Click "Create Blog" button
5. **Edit Blog**: Click "Edit" on your own blog posts
6. **Delete Blog**: Click "Delete" on your own blog posts
7. **Logout**: Click "Logout" button in the header

## License

MIT

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
