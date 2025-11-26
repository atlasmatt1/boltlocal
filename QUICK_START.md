# Quick Start: Add Rich Snippets to Your Shopify Homepage

## ✅ 5-Minute Setup Checklist

### Step 1: Access Your Theme (2 minutes)
- [ ] Log into Shopify Admin
- [ ] Go to **Online Store** → **Themes**
- [ ] Click **Actions** → **Edit code**
- [ ] Open `layout/theme.liquid`

### Step 2: Add the Code (2 minutes)
- [ ] Find `</head>` tag (near top of file)
- [ ] Copy entire contents of `complete-shopify-rich-snippets.liquid`
- [ ] Paste it **just before** `</head>`
- [ ] Click **Save**

### Step 3: Verify (1 minute)
- [ ] Visit https://store.sanesolution.com/
- [ ] Right-click → **View Page Source**
- [ ] Search for "application/ld+json" (should find 3 instances)
- [ ] Test at: https://search.google.com/test/rich-results

## 📋 What Gets Added

✅ **Organization Schema** - Your business info (name, logo, contact)
✅ **WebSite Schema** - Enables site search rich results
✅ **BreadcrumbList Schema** - Navigation structure

## 🎯 Expected Results

After implementation, you may see:
- Enhanced search results with your logo
- Star ratings (if you add review schema later)
- Business information in knowledge panels
- Site search box in search results

## ⏱️ Timeline

- **Code goes live**: Immediately after saving
- **Google indexing**: 1-4 weeks
- **Rich snippets appear**: 2-6 weeks (varies)

## 🔧 Customization

The code uses Shopify Liquid variables, so it automatically pulls:
- Shop name (`{{ shop.name }}`)
- Shop URL (`{{ shop.url }}`)
- Shop description (`{{ shop.description }}`)
- Social media links (from theme settings)
- Phone number (`{{ shop.phone }}`)

**To customize manually**, edit the JSON-LD code directly in `theme.liquid`.

## 📚 Need More Help?

- See `shopify-theme-implementation.md` for detailed instructions
- See `SHOPIFY_RICH_SNIPPETS_GUIDE.md` for comprehensive guide
- Test your implementation: https://search.google.com/test/rich-results
