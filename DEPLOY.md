# Deploy Lina's Treasures to Render - Quick Guide

## Before You Start

**What's your RinglyPro Render URL?**

You need to know your backend URL. It should look like:
- `https://ringlypro-crm.onrender.com`
- `https://aiagent-ringlypro.onrender.com`
- Or similar

## Step 1: Update API Configuration (REQUIRED!)

1. Open `js/config.js`
2. Find this line:
   ```javascript
   API_BASE_URL: 'https://YOUR-RINGLYPRO-URL.onrender.com',
   ```
3. Replace `YOUR-RINGLYPRO-URL` with your actual RinglyPro backend URL

**Example:**
```javascript
API_BASE_URL: 'https://aiagent.ringlypro.com',
```

## Step 2: Create GitHub Repository

```bash
cd /Users/manuelstagg/Documents/GitHub/linas-treasures-static

# Initialize git
git init
git add .
git commit -m "Initial commit - Lina's Treasures wholesale marketplace"

# Create repo on GitHub first, then:
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/linas-treasures-static.git
git push -u origin main
```

## Step 3: Deploy to Render

1. **Go to Render Dashboard**
   - https://dashboard.render.com

2. **Create New Static Site**
   - Click "New +" button
   - Select "Static Site"

3. **Connect Repository**
   - Choose "Connect GitHub"
   - Select `linas-treasures-static` repository

4. **Configure Static Site**
   ```
   Name: linas-treasures
   Branch: main
   Build Command: (leave empty)
   Publish Directory: .
   ```

5. **Click "Create Static Site"**
   - Render will deploy automatically
   - You'll get a URL like: `https://linas-treasures.onrender.com`

## Step 4: Add Custom Domain

1. **In Render:**
   - Go to your static site
   - Click "Settings"
   - Scroll to "Custom Domains"
   - Click "Add Custom Domain"
   - Enter: `linastreasures.com`
   - Render will show you DNS records to add

2. **In GoHighLevel:**
   - Go to Sites → Domains
   - Select `linastreasures.com`
   - Add DNS records provided by Render:
     ```
     Type: CNAME
     Name: www
     Value: linas-treasures.onrender.com

     Type: CNAME
     Name: @
     Value: linas-treasures.onrender.com
     ```

3. **Wait for DNS** (10-30 minutes)

4. **SSL Certificate** (Automatic)
   - Render will auto-generate SSL
   - Your site will be HTTPS

## Step 5: Enable CORS on Backend

Your RinglyPro backend needs to allow requests from your new domain.

In your RinglyPro code, update CORS settings:

```javascript
// In src/app.js or wherever CORS is configured
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://linastreasures.com',
    'https://www.linastreasures.com',
    'https://linas-treasures.onrender.com'
  ],
  credentials: true
}));
```

Redeploy RinglyPro after this change.

## Step 6: Test Your Site

Visit:
```
https://linastreasures.com
```

Test these features:
- [ ] Homepage loads
- [ ] Catalog shows products
- [ ] Product details work
- [ ] Add to cart works
- [ ] Cart page shows items
- [ ] Signup form displays
- [ ] Login form displays

## Troubleshooting

### Products Not Loading
**Cause:** API URL not configured correctly
**Fix:** Check `js/config.js` has correct backend URL

### CORS Errors in Console
**Cause:** Backend doesn't allow your domain
**Fix:** Update CORS settings in RinglyPro backend

### Page Not Found
**Cause:** DNS not propagated yet
**Fix:** Wait 30 minutes, try again

### SSL Certificate Error
**Cause:** Render still generating certificate
**Fix:** Wait 5-10 minutes after adding custom domain

## URLs After Deployment

- **Homepage:** `https://linastreasures.com`
- **Catalog:** `https://linastreasures.com/catalog.html`
- **Cart:** `https://linastreasures.com/cart.html`
- **Signup:** `https://linastreasures.com/signup.html`
- **Login:** `https://linastreasures.com/login.html`

## Cost

**FREE!** Static sites on Render are completely free.

## Updates

To update the site after deployment:

```bash
# Make changes locally
# Test them
# Then:

git add .
git commit -m "Update description"
git push

# Render will auto-deploy in 1-2 minutes
```

## Need Help?

Common issues:
1. **Config not updated:** Check `js/config.js`
2. **CORS errors:** Update backend CORS settings
3. **DNS not working:** Wait 30 min, check GHL DNS settings
4. **Products not showing:** Verify backend API is running

---

**Ready to deploy? Start with Step 1!**
