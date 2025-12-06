# Lina's Treasures - Static Site

This is the static frontend for Lina's Treasures wholesale marketplace.

## Backend API

The backend API runs on your RinglyPro CRM server at:
```
https://YOUR-RINGLYPRO-URL.onrender.com/api/linas-treasures
```

## Before Deploying to Render

**IMPORTANT:** Update the API URL in the JavaScript files:

1. Open `js/config.js`
2. Replace `YOUR-RINGLYPRO-URL` with your actual Render URL
3. Example: `https://ringlypro-crm.onrender.com`

## Deploy to Render

1. **Create GitHub Repository:**
   ```bash
   cd /Users/manuelstagg/Documents/GitHub/linas-treasures-static
   git init
   git add .
   git commit -m "Initial commit - Lina's Treasures static site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/linas-treasures-static.git
   git push -u origin main
   ```

2. **Create Static Site in Render:**
   - Go to https://render.com/dashboard
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Configure:
     - **Name:** linas-treasures
     - **Build Command:** (leave empty)
     - **Publish Directory:** `.` (just a period)
   - Click "Create Static Site"

3. **Add Custom Domain:**
   - In Render dashboard → Your static site
   - Settings → Custom Domains
   - Add: `linastreasures.com`
   - Copy the CNAME records shown

4. **Configure DNS in GoHighLevel:**
   - Go to your GHL domain settings
   - Add the CNAME records from Render
   - Wait 10-30 minutes for DNS propagation

5. **Test Your Site:**
   ```
   https://linastreasures.com
   ```

## File Structure

```
linas-treasures-static/
├── index.html              # Homepage
├── catalog.html            # Product catalog
├── product-detail.html     # Product details
├── cart.html               # Shopping cart
├── checkout.html           # Checkout page
├── order-confirmation.html # Order success
├── signup.html             # Retailer signup
├── login.html              # Partner login
├── css/
│   └── main.css           # All styles
├── js/
│   ├── config.js          # API configuration (UPDATE THIS!)
│   ├── catalog.js         # Catalog functionality
│   ├── product-detail.js  # Product detail logic
│   └── cart-page.js       # Cart management
└── README.md              # This file
```

## Features

- ✅ Beautiful Faire-style design
- ✅ Product catalog with filters
- ✅ Shopping cart
- ✅ Responsive mobile design
- ✅ Retailer signup
- ✅ Partner login
- 🔄 Connects to RinglyPro backend API
- 🔄 Uses RinglyPro database

## Cost

**FREE!** Static sites on Render are completely free.

## Support

If you have issues:
1. Check that API URL is correct in `js/config.js`
2. Verify your RinglyPro backend is running
3. Check browser console for errors
4. Verify CORS is enabled on backend

## Next Steps After Deployment

1. Test all pages work
2. Create JavaScript files for:
   - `js/checkout.js`
   - `js/signup.js`
   - `js/login.js`
   - `js/order-confirmation.js`
3. Add Google Analytics (optional)
4. Set up email marketing integration (optional)
