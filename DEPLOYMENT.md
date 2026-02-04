# Railway Deployment Checklist

## Quick Start (5 minutes)

### Option A: Deploy via GitHub (Recommended)

1. ✅ **Create a new GitHub repository**
   - Go to https://github.com/new
   - Name it (e.g., "cook-county-tax-analyzer")
   - Make it public or private

2. ✅ **Upload all project files**
   - Upload these files to your repository:
     - `server.js`
     - `package.json`
     - `.gitignore`
     - `README.md`
     - `public/` folder (with `index.html` and `cook_county_tax_analyzer.jsx`)

3. ✅ **Deploy to Railway**
   - Go to https://railway.app
   - Click "Start a New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will auto-detect Node.js and deploy
   - Wait 2-3 minutes for deployment

4. ✅ **Access your app**
   - Click "Settings" in Railway dashboard
   - Find "Domains" section
   - Click "Generate Domain"
   - Your app is live at: `https://[project-name].up.railway.app`

### Option B: Deploy via Railway CLI

1. ✅ **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. ✅ **Navigate to project folder**
   ```bash
   cd path/to/cook-county-tax-analyzer
   ```

3. ✅ **Login to Railway**
   ```bash
   railway login
   ```

4. ✅ **Initialize and deploy**
   ```bash
   railway init
   railway up
   ```

5. ✅ **Open your app**
   ```bash
   railway open
   ```

## Testing Locally First (Optional)

Before deploying to Railway, you can test locally:

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```

3. **Open browser**
   - Go to `http://localhost:3000`
   - Test with a sample Cook County PIN (e.g., "14174090190000")

## File Structure Verification

Make sure you have these files in the correct locations:

```
cook-county-tax-analyzer/
├── server.js                          ✅ Backend server
├── package.json                       ✅ Dependencies
├── railway.json                       ✅ Railway config
├── index.html                         ✅ HTML file
├── cook_county_tax_analyzer.jsx       ✅ React component
├── README.md                          ✅ Documentation
├── DEPLOYMENT.md                      ✅ This file
└── PROJECT_SUMMARY.md                 ✅ Project overview
```

All files should be at the ROOT level - no folders needed!

## Common Issues & Solutions

### Issue: "Application failed to respond"
**Solution**: 
- Check Railway logs for errors
- Ensure `package.json` has `"start": "node server.js"`
- Verify Node.js version is 18+

### Issue: "Module not found"
**Solution**:
- Ensure `package.json` includes all dependencies
- Railway should auto-install, but you can force rebuild

### Issue: "Cannot GET /"
**Solution**:
- Verify `public/` folder exists
- Check that `index.html` is in `public/`
- Ensure server.js serves static files: `app.use(express.static('public'))`

### Issue: "CORS errors in browser console"
**Solution**:
- This shouldn't happen with the proxy, but if it does:
- Verify backend is receiving requests
- Check browser network tab for actual errors

## Environment Setup (No action needed)

Railway automatically sets:
- ✅ `PORT` environment variable
- ✅ `NODE_ENV=production`
- ✅ Node.js version from `package.json`

No additional environment variables needed!

## Post-Deployment

After successful deployment:

1. ✅ **Test the app**
   - Enter a test PIN
   - Verify data loads correctly
   - Check that tax rates populate

2. ✅ **Set up custom domain (optional)**
   - In Railway dashboard → Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

3. ✅ **Monitor usage**
   - Railway free tier includes generous limits
   - Check usage in Railway dashboard

## Support

If you encounter issues:
- Check Railway logs: `railway logs`
- Review GitHub Actions (if using GitHub deployment)
- Consult Railway docs: https://docs.railway.app

## Success Indicators

Your deployment is successful when:
- ✅ Railway shows "Deployed" status
- ✅ Domain URL loads the application
- ✅ Can enter a PIN and fetch data
- ✅ Tax rate auto-populates
- ✅ Analysis generates narrative reports

## Next Steps

After deployment:
- Share the URL with users
- Monitor error logs for any issues
- Consider adding analytics (optional)
- Set up monitoring/alerts (optional)

---

**Estimated Total Time**: 5-10 minutes
**Difficulty**: Easy (No coding required)
**Cost**: Free (Railway free tier)
