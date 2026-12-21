-- MediaShare Database Setup SQL
-- Run this in Supabase SQL Editor

-- Create the media table
CREATE TABLE IF NOT EXISTS media (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  caption TEXT,
  media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'video')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT valid_file_url CHECK (file_url ~ '^https://')
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_media_created_at ON media (created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE media ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public read" ON media;
DROP POLICY IF EXISTS "Allow public insert" ON media;
DROP POLICY IF EXISTS "Allow public delete" ON media;

-- Create policies - completely public access
CREATE POLICY "Allow public read"
  ON media FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert"
  ON media FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public delete"
  ON media FOR DELETE
  USING (true);

-- Optional: Create a view for public access
CREATE OR REPLACE VIEW media_public AS
SELECT 
  id,
  file_name,
  file_url,
  caption,
  media_type,
  created_at
FROM media
ORDER BY created_at DESC;

-- Grant permissions
GRANT SELECT ON TABLE media TO anon;
GRANT INSERT ON TABLE media TO anon;
GRANT DELETE ON TABLE media TO anon;
GRANT USAGE ON SEQUENCE media_id_seq TO anon;
