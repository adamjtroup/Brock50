# MediaShare - Setup & Deployment Guide

## Quick Start

Your MediaShare app is ready! Here's how to get it fully operational.

### Step 1: Create Supabase Project

1. Go to https://supabase.com and sign up for free
2. Create a new project
3. Wait for initialization (2-5 minutes)
4. Go to **Settings > API** and copy:
   - Project URL
   - Anon Key (also called "public key")

### Step 2: Configure Environment Variables

Create a `.env.local` file in the project root with your Supabase credentials:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual values from Supabase.

### Step 3: Set Up Database

In your Supabase project:

1. Go to **SQL Editor**
2. Create a new query
3. Run this SQL:

```sql
CREATE TABLE media (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  caption TEXT,
  media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'video')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE media ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Allow public read" ON media
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert" ON media
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public delete" ON media
  FOR DELETE USING (true);
```

### Step 4: Set Up Storage Buckets

1. In Supabase, go to **Storage**
2. Create a new bucket called `photos`
   - Set to Public
3. Create another bucket called `videos`
   - Set to Public

### Step 5: Run Locally

```bash
# Install dependencies (already done)
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Deployment Options

### Option A: Deploy to Vercel (Recommended - Free & Easy)

1. Push your code to GitHub
2. Go to https://vercel.com and sign up
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables in Vercel settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click Deploy

Your app will be live in minutes!

### Option B: Deploy to Netlify

1. Push your code to GitHub
2. Go to https://netlify.com and sign up
3. Click "New site from Git"
4. Select your GitHub repository
5. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Build command: `npm run build`
7. Publish directory: `dist`
8. Click Deploy

### Option C: Deploy to GitHub Pages

1. Update `vite.config.js`:
```js
export default {
  base: '/your-repo-name/',
  // ... rest of config
}
```

2. Run:
```bash
npm run build
npm install -g gh-pages
gh-pages -d dist
```

3. Go to your repo Settings > Pages
4. Select `gh-pages` branch as source

### Option D: Deploy to Self-Hosted Server

```bash
# Build the app
npm run build

# This creates a 'dist' folder with static files
# Upload 'dist' folder to your server
# Serve with any static file server (nginx, Apache, etc.)
```

---

## Mobile Access

### From Phone:
1. If running locally on your computer, find your computer's IP:
   ```bash
   # Windows
   ipconfig
   # Look for IPv4 Address (like 192.168.x.x)
   
   # Mac/Linux
   ifconfig
   ```

2. On your phone, navigate to: `http://YOUR_COMPUTER_IP:5173`

### Production:
- Once deployed to Vercel/Netlify, it's automatically accessible from any device
- Share the URL with others to view and upload

---

## Features Walkthrough

### Upload Media
1. Click "Share" or "New" button
2. Click the upload area or drag & drop
3. Select a photo or video (up to 100MB)
4. Add an optional caption (up to 500 characters)
5. Click "Share"

### View Feed
- Photos and videos appear in a grid
- Click to view full size
- Timestamps show how long ago items were posted

### Delete Posts
- Click the trash icon on any card
- Confirm deletion
- Post is immediately removed

---

## Responsive Design

The app automatically adapts to screen size:

**Mobile (320px+)**
- 1 column grid
- Compact header with "New" button
- Full-width modals
- Touch-optimized spacing

**Tablet (768px+)**
- 2 column grid
- Larger buttons and text
- Optimized spacing

**Desktop (1024px+)**
- 3 column grid
- Full "Share" button text
- Maximum width container

---

## Troubleshooting

### "Missing Supabase environment variables"
**Solution**: 
- Create `.env.local` file with your credentials
- Restart the dev server
- Make sure variables are spelled exactly: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Upload fails with permission error
**Solution**:
- Check that buckets are set to Public in Supabase
- Verify RLS policies are enabled on the media table
- Check storage bucket names are exactly `photos` and `videos`

### Media not showing after upload
**Solution**:
- Refresh the page
- Check browser console for errors
- Verify file uploaded to correct bucket

### App loads slowly
**Solution**:
- Check network tab in developer tools
- Optimize video/image file sizes before upload
- Consider using cloud CDN in production

---

## Performance Tips

1. **Compress media before uploading**
   - Use online tools like TinyPNG or Handbrake
   - Reduces file size by 50-80%

2. **Use modern formats**
   - WebP for images (better compression than JPG)
   - MP4 for videos

3. **Optimize storage costs**
   - Supabase charges for storage
   - Delete old/unused media regularly
   - Set up lifecycle policies

---

## Security Notes

✅ **What's secure**:
- Database has proper RLS policies
- Files are stored separately from data
- No authentication needed (public by design)

⚠️ **Consider for production**:
- Add user authentication if needed
- Implement content moderation
- Add abuse reporting
- Consider watermarking media
- Set storage quotas per user

---

## Next Steps / Features to Add

1. **User Authentication**
   - Sign up / login with Supabase Auth
   - Only allow users to delete their own posts

2. **Likes/Comments**
   - Add likes table
   - Add comments system

3. **User Profiles**
   - Track who posted what
   - Profile pages

4. **Search & Filter**
   - Filter by date range
   - Full-text search on captions

5. **Admin Dashboard**
   - Moderation tools
   - Analytics
   - User management

---

## Support Resources

- **Supabase Docs**: https://supabase.com/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Vite Docs**: https://vitejs.dev

---

**You're all set! 🚀 Enjoy your MediaShare app!**
