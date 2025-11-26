# Step-by-Step Shopify Theme Implementation

## Method 1: Adding to theme.liquid (Recommended)

### Step 1: Access Theme Editor
1. Log into Shopify Admin
2. Navigate to **Online Store** → **Themes**
3. Click **Actions** → **Edit code** on your active theme

### Step 2: Locate theme.liquid
- In the left sidebar, find **Layout** folder
- Click on `theme.liquid`

### Step 3: Find the `<head>` Section
- Look for the `<head>` tag (usually near the top)
- Find the closing `</head>` tag

### Step 4: Add JSON-LD Code
Paste the following code **just before** the `</head>` tag:

```liquid
{% comment %} Rich Snippets - Organization Schema {% endcomment %}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "{{ shop.name }}",
  "url": "{{ shop.url }}",
  "logo": "{{ shop.brand.logo | image_url: width: 500 }}",
  "description": "{{ shop.description | escape }}",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "{{ shop.phone | default: '+1-XXX-XXX-XXXX' }}",
    "contactType": "customer service",
    "areaServed": "US",
    "availableLanguage": ["en"]
  },
  "sameAs": [
    {% if settings.social_facebook_link != blank %}"{{ settings.social_facebook_link }}",{% endif %}
    {% if settings.social_instagram_link != blank %}"{{ settings.social_instagram_link }}",{% endif %}
    {% if settings.social_twitter_link != blank %}"{{ settings.social_twitter_link }}",{% endif %}
    {% if settings.social_linkedin_link != blank %}"{{ settings.social_linkedin_link }}"{% endif %}
  ]
}
</script>

{% comment %} Rich Snippets - WebSite Schema {% endcomment %}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "{{ shop.name }}",
  "url": "{{ shop.url }}",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "{{ shop.url }}/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
</script>

{% comment %} Rich Snippets - BreadcrumbList Schema {% endcomment %}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "{{ shop.url }}"
    }
  ]
}
</script>
```

### Step 5: Customize (Optional)
- Update phone number if `{{ shop.phone }}` is not set
- Add more social media links if needed
- Adjust area served and languages as needed

### Step 6: Save
- Click **Save** in the top right
- Your changes are live immediately

## Method 2: Using a Shopify App

If you prefer not to edit code, consider using a Shopify app:
- **Schema Plus** (paid)
- **Smart SEO** (paid)
- **JSON-LD for SEO** (free/paid options)

## Method 3: Adding to Specific Templates

If you want rich snippets only on the homepage:

1. Go to **Templates** → `index.liquid` (or your homepage template)
2. Add the JSON-LD code in the `<head>` section (same as Method 1)

## Verification

After saving:

1. Visit your homepage: https://store.sanesolution.com/
2. View page source (Right-click → View Page Source)
3. Search for "application/ld+json" to verify the code is present
4. Test with Google Rich Results Test: https://search.google.com/test/rich-results

## Troubleshooting

**Code not appearing?**
- Clear your browser cache
- Check that you saved the file correctly
- Verify you're looking at the correct theme

**Validation errors?**
- Use Google's Rich Results Test tool
- Check that all required fields are filled
- Ensure JSON syntax is correct (no trailing commas)

**Rich snippets not showing in search?**
- Can take 1-4 weeks to appear
- Ensure your site is indexed by Google
- Check Google Search Console for any issues
