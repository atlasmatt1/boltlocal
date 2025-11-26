# Quick Reference - Shopify Rich Snippets

## 🎯 One-Page Implementation Checklist

### Step 1: Access Theme Code
```
Shopify Admin → Online Store → Themes → Actions → Edit code
```

### Step 2: Create Snippet
```
Snippets folder → Add a new snippet → Name: "rich-snippets"
Copy contents from rich-snippets.liquid → Save
```

### Step 3: Add to Theme
```
Layout → theme.liquid
Find: </head>
Add BEFORE </head>: {% render 'rich-snippets' %}
Save
```

### Step 4: Test
```
https://search.google.com/test/rich-results
Enter: https://store.sanesolution.com/
```

## 📋 Schema Types Included

| Schema Type | Purpose | Benefit |
|------------|---------|---------|
| Organization | Business info, logo, contacts | Brand recognition in search |
| WebSite | Site search functionality | Search box in Google results |
| BreadcrumbList | Site structure | Better navigation understanding |
| ItemList (Products) | Featured products | Product rich results |

## 🔍 Testing URLs

| Tool | URL |
|------|-----|
| Rich Results Test | https://search.google.com/test/rich-results |
| Schema Validator | https://validator.schema.org/ |
| JSON Validator | https://jsonlint.com/ |
| Search Console | https://search.google.com/search-console |

## ⚙️ Required Information

Update these in your Shopify settings BEFORE implementing:

- ☐ Business name
- ☐ Business description
- ☐ Logo (600x60px minimum)
- ☐ Phone number
- ☐ Social media links (Settings → Social media)
- ☐ Physical address (if applicable)

## 🚨 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| Logo missing | Upload in: Customize → Theme settings → Logo |
| Social links empty | Add in: Customize → Theme settings → Social media |
| JSON syntax error | Check for trailing commas, validate at jsonlint.com |
| Not showing on homepage | Verify template.name == 'index' condition |

## 📱 Where Snippets Are Added

```
theme.liquid (Layout folder)
├── <head>
│   ├── ... theme code ...
│   ├── {% render 'rich-snippets' %} ← ADD HERE
│   └── </head>
└── <body>
```

## 🎨 Customization Quick Links

**Add business hours:**
```liquid
"openingHoursSpecification": [{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "opens": "09:00",
  "closes": "17:00"
}]
```

**Add ratings:**
```liquid
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "reviewCount": "1250"
}
```

**Add location coordinates:**
```liquid
"geo": {
  "@type": "GeoCoordinates",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

## ⏱️ Timeline

| When | What Happens |
|------|--------------|
| Immediately | Schema markup is live on your site |
| 1-2 days | Google crawls and validates |
| 1-4 weeks | Rich results may appear in search |
| Ongoing | Monitor Search Console for errors |

## 📊 Success Metrics

Check these in Google Search Console after 2-4 weeks:

- ☐ Valid structured data detected
- ☐ No errors in Coverage report
- ☐ Enhanced search appearance
- ☐ Sitelinks search box visible
- ☐ Click-through rate improvement

## 🔗 Important Links

- **Your Store**: https://store.sanesolution.com/
- **Test Tool**: https://search.google.com/test/rich-results
- **Documentation**: See IMPLEMENTATION-GUIDE.md

## 💡 Pro Tips

1. Always test after adding schema markup
2. Re-test after theme updates
3. Keep business information current
4. Monitor Search Console weekly
5. Consider adding FAQ and How-to schemas for other pages
6. Use only accurate, truthful information
7. Don't add markup for invisible content

---

**Need the full guide?** See [IMPLEMENTATION-GUIDE.md](./IMPLEMENTATION-GUIDE.md)
