# Blog App Setup Guide

## Quick Supabase SQL Setup

Run this in your Supabase SQL Editor:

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

## Environment Setup

1. Copy `.env.example` to `.env`
2. Add your Supabase URL and anon key
3. Disable email confirmation in Supabase Auth settings

## Development

```bash
npm install
npm run dev
```

## Deployment

### Vercel (Recommended)

```bash
vercel
```

### Netlify

```bash
npm run build
netlify deploy --prod
```

Add environment variables in the hosting dashboard.
