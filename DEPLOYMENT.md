# MediaShare - Complete Deployment Guide

## ✅ Pre-Deployment Checklist

Before deploying to production, verify:

- [ ] Supabase project created and configured
- [ ] Database table created with RLS policies
- [ ] Storage buckets created (photos, videos) and set to public
- [ ] `.env.local` has correct credentials
- [ ] App runs locally without errors: `npm run dev`
- [ ] Mobile and desktop views tested and working
- [ ] Upload/delete functionality verified
- [ ] All environment variables set up

---

## 🚀 Deployment Options (Choose One)

### **Option 1: Vercel (Recommended)**

**Why**: Free, automatic deployments, excellent performance

**Steps**:

1. **Prepare GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial MediaShare commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mediashare.git
   git push -u origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Select your repository
   - Choose "Next.js" as framework (or leave blank, it will auto-detect)

3. **Configure Environment Variables**
   - In Vercel project settings, go to "Environment Variables"
   - Add:
     - `VITE_SUPABASE_URL`: your_supabase_url
     - `VITE_SUPABASE_ANON_KEY`: your_anon_key
   - Click "Save"

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)
   - Your app is live! 🎉

5. **Custom Domain (Optional)**
   - In Vercel settings, go to "Domains"
   - Add your custom domain
   - Follow DNS setup instructions

---

### **Option 2: Netlify**

**Why**: Similar to Vercel, good for static sites

**Steps**:

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Go to Netlify**
   - Visit https://netlify.com
   - Sign up with GitHub
   - Click "New site from Git"
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

4. **Set Environment Variables**
   - Site settings → Build & deploy → Environment
   - Add:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Redeploy the site

5. **Custom Domain (Optional)**
   - Domain settings → Add custom domain
   - Follow DNS instructions

---

### **Option 3: GitHub Pages**

**Why**: Free, works with GitHub

**Steps**:

1. **Update vite.config.js**
   ```js
   export default defineConfig({
     base: '/mediashare/',  // Replace with your repo name
     // ... rest of config
   })
   ```

2. **Build and deploy**
   ```bash
   npm run build
   npm install -g gh-pages
   gh-pages -d dist
   ```

3. **Enable GitHub Pages**
   - Go to repo Settings → Pages
   - Source: `gh-pages` branch
   - Save
   - Your site is at: `https://YOUR_USERNAME.github.io/mediashare`

---

### **Option 4: Self-Hosted Server**

**Why**: Full control, can customize

**Prerequisites**:
- Server with Node.js/static file serving capability
- SSH access or FTP
- Domain name (optional but recommended)

**Steps**:

1. **Build the app**
   ```bash
   npm run build
   # Creates 'dist' folder with static files
   ```

2. **Upload to Server**
   ```bash
   # Option A: Using FTP (FileZilla, etc.)
   # Upload contents of 'dist' folder to web root
   
   # Option B: Using SCP
   scp -r dist/* user@your-server.com:/var/www/mediashare/
   ```

3. **Configure Web Server (Nginx Example)**
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     
     location / {
       root /var/www/mediashare;
       try_files $uri $uri/ /index.html;
     }
   }
   ```

4. **Configure Web Server (Apache Example)**
   ```apache
   <Directory /var/www/mediashare>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </Directory>
   ```

5. **Set up HTTPS**
   ```bash
   # Using Let's Encrypt (free)
   sudo certbot certonly --webroot -w /var/www/mediashare -d your-domain.com
   ```

---

## 🔧 Post-Deployment Steps

After deploying, complete these steps:

### 1. Test All Features
- [ ] Load app in browser
- [ ] Upload photo/video
- [ ] Add caption
- [ ] View in feed
- [ ] Delete post
- [ ] Test on mobile device (scan QR code or enter URL)

### 2. Performance Check
- [ ] Run Lighthouse audit (Chrome DevTools)
- [ ] Check Core Web Vitals
- [ ] Test on slow 3G network

### 3. Security Check
- [ ] Enable HTTPS (should be default)
- [ ] Check CORS is properly configured
- [ ] Verify RLS policies are active
- [ ] Test cannot access other users' uploads (if implemented)

### 4. Configure Analytics (Optional)
- Vercel: Automatic
- Netlify: Enable Analytics in settings
- Self-hosted: Add Google Analytics or similar

### 5. Set Up Monitoring (Optional)
- Vercel: Automatic monitoring
- Netlify: Error tracking available
- Self-hosted: Set up error logging service

---

## 📱 Mobile Device Access

### For Local Development
If running on your computer:

1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   # Look for IPv4 Address (e.g., 192.168.1.100)
   
   # Mac/Linux
   ifconfig
   # Look for inet address
   ```

2. On phone, open browser:
   - Go to: `http://YOUR_IP:5173`
   - Example: `http://192.168.1.100:5173`

### For Production
Once deployed:
- Share the URL with others
- Create QR code linking to your app
- Works on any device with internet access

---

## 🔒 Security Considerations

### Environment Variables
✅ **Never commit** `.env.local` to Git
✅ Always use hosting platform's secret management
✅ Rotate keys periodically

### Database Security
✅ Verify RLS policies are correct
✅ Set appropriate expiration on URLs
✅ Consider rate limiting uploads

### File Upload Security
✅ Validate file types server-side
✅ Scan for malware (consider antivirus service)
✅ Set storage limits per bucket

### HTTPS
✅ Always use HTTPS in production
✅ Set security headers
✅ Enable CSP (Content Security Policy)

---

## 💰 Cost Estimation

### Vercel/Netlify
- **Free tier**: Perfect for small projects
  - 100GB bandwidth/month
  - Unlimited deployments
  - Free SSL/HTTPS

### Supabase
- **Free tier**:
  - 500MB database space
  - 1GB file storage
  - Great for testing
- **Pro tier**: $25/month
  - 8GB database
  - 100GB storage
  - Better performance

### Custom Server
- **Small VPS**: $3-10/month
  - Linode, DigitalOcean, Vultr
  - Includes domain features

---

## 📊 Scaling Recommendations

As your app grows:

### Database
- Monitor storage usage in Supabase dashboard
- Archive old media periodically
- Implement pagination for feed (currently loads all)

### Storage
- Consider image CDN for caching
- Implement image optimization pipeline
- Monitor bandwidth usage

### Code
- Add authentication for user accounts
- Implement user quotas
- Add content moderation

### Infrastructure
- Consider upgrading Supabase plan
- Add database backups
- Implement rate limiting

---

## 🆘 Troubleshooting Deployment

### Build Fails
**Problem**: `npm run build` fails
**Solution**:
```bash
# Clear cache
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Environment Variables Not Working
**Problem**: "Missing Supabase environment variables"
**Solution**:
1. Verify variable names are exact (case-sensitive)
2. Restart development server
3. For Vercel/Netlify: Redeploy after adding variables

### CORS Errors
**Problem**: "CORS policy" errors in browser console
**Solution**:
1. Verify Supabase URL is correct
2. Check storage bucket is public
3. Clear browser cache

### Slow Upload/Download
**Problem**: Media takes long to upload
**Solution**:
- Compress media files before upload
- Check internet connection speed
- Upgrade Supabase plan if needed

### Storage Bucket "Not Found"
**Problem**: Upload fails with "Bucket not found"
**Solution**:
1. Verify bucket names are `photos` and `videos` (case-sensitive)
2. Check buckets exist in Supabase Storage
3. Ensure buckets are set to Public

---

## 📈 Monitoring & Maintenance

### Weekly
- Check error logs (Vercel/Netlify)
- Monitor Supabase storage usage
- Test upload/delete functionality

### Monthly
- Review performance metrics
- Check for unused storage to delete
- Update dependencies: `npm outdated`

### Quarterly
- Update all packages: `npm update`
- Review security advisories: `npm audit`
- Optimize images/videos

---

## 🎓 Learning Resources

If you need to make changes:

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com
- **Supabase**: https://supabase.com/docs
- **Deployment**: https://vercel.com/docs

---

## 🎉 Congratulations!

Your MediaShare app is live! 

### Next Steps:
1. Share the link with friends
2. Gather feedback
3. Plan future features (comments, likes, etc.)
4. Monitor performance and usage

**Happy sharing! 📸🎥**
