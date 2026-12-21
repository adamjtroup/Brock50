# MediaShare - Photo & Video Sharing App

A modern, responsive photo and video sharing application built with React, Vite, Tailwind CSS, and Supabase.

## Features

✨ **Easy Uploads** - Share photos and videos from your phone or desktop
📱 **Fully Responsive** - Beautiful on mobile, tablet, and desktop
🎥 **Media Support** - Upload photos (JPG, PNG, etc.) and videos
💬 **Captions** - Add optional captions to your posts
🔄 **Real-time Feed** - See all shared moments in a centralized place
🗑️ **Delete Posts** - Remove your posts anytime
⚡ **Fast & Modern** - Built with Vite for instant loading

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Icons**: Lucide React

## Setup Instructions

### 1. Prerequisites

- Node.js 16+ installed
- A Supabase account (free at https://supabase.com)

### 2. Create Supabase Project

1. Go to [Supabase](https://supabase.com) and create a new project
2. Wait for the project to initialize
3. Get your project credentials from Settings > API

### 3. Set Up Database

Run the following SQL in Supabase SQL Editor to create the media table:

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

-- Enable RLS (Row Level Security)
ALTER TABLE media ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read and write
CREATE POLICY "Allow public read" ON media
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert" ON media
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public delete" ON media
  FOR DELETE USING (true);
```

### 4. Set Up Storage Buckets

In Supabase Storage, create two public buckets:
- `photos` - For image uploads
- `videos` - For video uploads

Make sure both buckets have public read access.

### 5. Install & Configure

```bash
# Install dependencies
npm install

# Create .env.local file with your Supabase credentials
echo "VITE_SUPABASE_URL=https://your-project.supabase.co" > .env.local
echo "VITE_SUPABASE_ANON_KEY=your-anon-key" >> .env.local
```

Replace the values with your actual Supabase project URL and anon key.

### 6. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## Mobile & Desktop Responsiveness

The app is fully optimized for:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop (1024px and up)

The layout automatically adapts with:
- Flexible grid that changes from 1 column on mobile to 3 columns on desktop
- Touch-friendly buttons and inputs
- Optimized image/video preview sizes
- Full-width modals on mobile, centered on desktop

## File Size Limits

- Maximum file size: 100MB per upload
- Supported formats:
  - Images: JPG, PNG, GIF, WebP, etc.
  - Videos: MP4, WebM, MOV, etc.

## Project Structure

```
src/
├── components/
│   ├── UploadModal.jsx      # Upload form and file handling
│   └── MediaCard.jsx        # Individual media display card
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
├── index.css                # Global styles
└── supabaseClient.js        # Supabase configuration
```

## Tips for Best Results

1. **Mobile Upload**: Use your phone's camera to upload photos directly
2. **Compression**: For large videos, consider compressing before upload
3. **Captions**: Keep captions concise and descriptive
4. **File Types**: Most common formats are supported

## Troubleshooting

### "Missing Supabase environment variables"
- Make sure your `.env.local` file has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart the dev server after adding environment variables

### Upload fails
- Check that storage buckets exist and are public
- Verify file size is under 100MB
- Ensure internet connection is stable

### Media not appearing
- Check database RLS policies are set correctly
- Verify storage bucket is public
- Reload the page

## License

MIT

## Support

For issues or questions, refer to:
- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
