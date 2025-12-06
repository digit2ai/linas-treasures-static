# 🎉 Lina's Treasures - Ready to Deploy!

Your static wholesale marketplace is ready to go live!

---

## ✅ What's Ready

Your static site has been created at:
```
/Users/manuelstagg/Documents/GitHub/linas-treasures-static
```

**Files included:**
- ✅ 8 HTML pages (homepage, catalog, cart, checkout, etc.)
- ✅ Complete CSS design system
- ✅ JavaScript functionality (catalog, product details, cart)
- ✅ Configuration file for API connection
- ✅ Git repository initialized
- ✅ README and deployment guides

---

## 🚀 Deploy in 3 Steps

### Step 1: Update Backend URL (2 minutes)

1. Find your RinglyPro Render URL
   - Go to https://dashboard.render.com
   - Find your RinglyPro service
   - Copy the URL (e.g., `https://ringlypro-crm.onrender.com`)

2. Edit `js/config.js`:
   ```javascript
   API_BASE_URL: 'https://YOUR-RINGLYPRO-URL.onrender.com',
   ```
   Replace with your actual URL:
   ```javascript
   API_BASE_URL: 'https://aiagent.ringlypro.com',
   ```

3. Save the file

### Step 2: Push to GitHub (5 minutes)

1. Create new repository on GitHub:
   - Go to https://github.com/new
   - Repository name: `linas-treasures-static`
   - Make it Public
   - Don't initialize with README (we already have one)
   - Create repository

2. Push code:
   ```bash
   cd /Users/manuelstagg/Documents/GitHub/linas-treasures-static
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/linas-treasures-static.git
   git push -u origin main
   ```

### Step 3: Deploy to Render (10 minutes)

1. **Create Static Site:**
   - Go to https://dashboard.render.com
   - Click "New +" → "Static Site"
   - Connect to GitHub
   - Select `linas-treasures-static` repository

2. **Configure:**
   ```
   Name: linas-treasures
   Branch: main
   Build Command: (leave empty)
   Publish Directory: .
   ```

3. **Deploy:**
   - Click "Create Static Site"
   - Wait 1-2 minutes for deployment
   - You'll get a URL: `https://linas-treasures.onrender.com`

4. **Add Custom Domain:**
   - In Render: Settings → Custom Domains
   - Add: `linastreasures.com`
   - Copy the CNAME records shown

5. **Update DNS in GoHighLevel:**
   - Go to your GHL domain settings
   - Add the CNAME records from Render
   - Wait 10-30 minutes

6. **Test:**
   - Visit `https://linastreasures.com`
   - Browse products, add to cart, test features

---

## ⚙️ Enable CORS on Backend

For the static site to connect to your RinglyPro backend, update CORS:

**In your RinglyPro code** (`src/app.js`):
```javascript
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

Then redeploy RinglyPro.

---

## 📁 What's In This Folder

```
linas-treasures-static/
├── START_HERE.md          ← You are here
├── DEPLOY.md              ← Detailed deployment guide
├── README.md              ← Project overview
│
├── index.html             ← Homepage
├── catalog.html           ← Product catalog
├── product-detail.html    ← Product details
├── cart.html              ← Shopping cart
├── checkout.html          ← Checkout page
├── order-confirmation.html ← Order success
├── signup.html            ← Retailer signup
├── login.html             ← Partner login
│
├── css/
│   └── main.css           ← All styles
│
└── js/
    ├── config.js          ← API configuration (UPDATE THIS!)
    ├── catalog.js         ← Catalog functionality
    ├── product-detail.js  ← Product detail logic
    └── cart-page.js       ← Cart management
```

---

## 🔧 Configuration Checklist

Before deploying, make sure:

- [ ] `js/config.js` has correct RinglyPro URL
- [ ] Git repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] Static site created on Render
- [ ] Custom domain added in Render
- [ ] DNS records added in GoHighLevel
- [ ] CORS enabled on RinglyPro backend
- [ ] Tested the live site

---

## 💰 Cost

**$0 per month** - Static sites are FREE on Render!

---

## 🎯 After Deployment

Your site will be live at:
```
https://linastreasures.com
https://linastreasures.com/catalog.html
https://linastreasures.com/cart.html
https://linastreasures.com/signup.html
```

Clean, professional URLs! ✨

---

## 📞 Need Help?

**Stuck on Step 1?**
- Your RinglyPro URL should look like: `https://something.onrender.com`
- Find it in Render dashboard → Your RinglyPro web service

**Stuck on Step 2?**
- Make sure you create the GitHub repo first
- Copy the exact URL they give you
- Replace YOUR-USERNAME with your actual GitHub username

**Stuck on Step 3?**
- Make sure the repository is pushed to GitHub first
- Select "Static Site" not "Web Service"
- Leave build command empty
- Use `.` (just a period) for publish directory

**Products not loading?**
- Check browser console for errors (F12 → Console)
- Verify `js/config.js` has correct backend URL
- Make sure RinglyPro backend is running
- Enable CORS on backend

---

## 🎊 You're Almost There!

1. Update `js/config.js` with your backend URL
2. Push to GitHub
3. Deploy to Render
4. Point your domain
5. Launch! 🚀

**Your wholesale marketplace will be LIVE in under 20 minutes!**

---

**Ready? Start with Step 1!** ⬆️
