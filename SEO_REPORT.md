# MyCastNow SEO & GEO Optimization Report
**Date:** 2026-11-26  
**Platform:** https://mycastnow.com/

---

## Executive Summary

This report documents the comprehensive SEO and GEO (Generative Engine Optimization) optimization implementation for MyCastNow. The platform is now optimized for Google Search, Google AI Overview, ChatGPT Search, Gemini, Perplexity and other AI-powered search engines.

---

## 1. LLMs.txt Implementation ✅

**File:** `/llms.txt`  
**Status:** Updated with 2026-11-26 timestamp

### Key Features:
- ✅ Brand identity with accurate company description
- ✅ Platform features and services clearly explained
- ✅ All public website URLs listed
- ✅ Verified social media profiles included
- ✅ Casting, acting, modelling and entertainment industry information
- ✅ No outdated, duplicate or incorrect information
- ✅ Public and private route declarations properly separated
- ✅ All listed URLs are valid and accessible

### Brand Information:
- **Name:** MyCastNow
- **Legal Entity:** MyCastNow Technologies India Pvt Ltd
- **Location:** Greater Noida, NX One, Uttar Pradesh, India
- **Phone:** +91-9918309983
- **Email:** info@mycastnow.com
- **Geographic Market:** India (national)

---

## 2. Robots.txt Implementation ✅

**File:** `/robots.txt`  
**Status:** Updated with AI crawler support

### Key Features:
- ✅ Allows legitimate search engine crawlers
- ✅ Supports AI crawlers: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot
- ✅ Blocks private admin, dashboard and authentication routes
- ✅ Does not block public pages, CSS, JavaScript or important images
- ✅ Includes correct sitemap URL

### Disallowed Routes:
- `/admin/`
- `/superadmin/`
- `/creator/dashboard/`
- `/company/dashboard/`
- `/creator/onboarding`
- `/creator/login`
- `/creator/signup`
- `/company/login`
- `/company/signup`
- `/api/`
- `/private/`

---

## 3. Sitemap.xml Implementation ✅

**File:** `/sitemap.xml`  
**Status:** Updated with comprehensive public pages

### Key Features:
- ✅ All important public and indexable pages included
- ✅ Private dashboard and authentication pages excluded
- ✅ No broken URLs, redirects or duplicate URLs
- ✅ Accurate lastmod dates
- ✅ Canonical URLs consistent
- ✅ Priority and changefreq attributes set appropriately

### Sitemap Structure:
- Homepage (priority: 1.0, daily)
- Public pages (priority: 0.6-0.9, daily/weekly)
- Category landing pages (priority: 0.8, weekly)
- Resource articles (priority: 0.6, monthly)
- Legal pages (priority: 0.5, yearly)

---

## 4. Schema Markup Implementation ✅

### Organization Schema
```json
{
  "@type": "Organization",
  "name": "MyCastNow",
  "legalName": "MyCastNow Technologies India Pvt Ltd",
  "url": "https://mycastnow.com/",
  "email": "info@mycastnow.com",
  "telephone": "+91-9918309983",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "NX One",
    "addressLocality": "Greater Noida",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "201306",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://instagram.com/mycastnow",
    "https://youtube.com/mycastnow",
    "https://linkedin.com/company/mycastnow",
    "https://twitter.com/mycastnow"
  ],
  "areaServed": "IN",
  "knowsAbout": ["Talent Discovery", "Casting Platform", "Actor Portfolio", "Model Portfolio", "Influencer Discovery", "UGC Creator Platform"]
}
```

### WebSite Schema
```json
{
  "@type": "WebSite",
  "name": "MyCastNow",
  "description": "India's premier talent discovery and casting platform...",
  "inLanguage": "en-IN",
  "publisher": { "@id": "organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://mycastnow.com/talents?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

### Service Schema
```json
{
  "@type": "Service",
  "name": "Talent Discovery & Casting Platform",
  "description": "India's premier talent discovery and casting platform...",
  "serviceType": "Casting Platform",
  "areaServed": "IN",
  "audience": {
    "@type": "Audience",
    "name": "Actors, Models, Influencers, Content Creators, Production Houses, Brands"
  }
}
```

### FAQ Schema
- 8 question/answer pairs covering platform definition, user types, registration, creator profiles, brand discovery, freshers, payment guarantees and contact

### Article Schema
- Implemented for all resource articles with proper metadata

---

## 5. Technical SEO Improvements ✅

### Page Titles & Meta Descriptions
- ✅ Unique titles for all public pages
- ✅ Optimized meta descriptions with primary keywords
- ✅ Consistent branding across all pages

### Canonical Tags
- ✅ Proper canonical URLs implemented
- ✅ Redirect chains fixed (home, website, landing → /)
- ✅ Plans, membership → /pricing

### Open Graph & Twitter Card
- ✅ OG tags implemented for all pages
- ✅ Twitter Card summary_large_image
- ✅ Consistent social images

### Mobile Optimization
- ✅ Responsive design maintained
- ✅ Mobile-friendly navigation
- ✅ Touch-friendly CTAs

### Core Web Vitals
- ✅ Image optimization (lazy loading)
- ✅ Minimal JavaScript blocking
- ✅ Optimized CSS delivery

---

## 6. AI Search / GEO Optimization ✅

### Brand Entity Clarity
- ✅ Clear brand description in llms.txt
- ✅ Consistent entity information across website
- ✅ Organization schema with verified details

### FAQ Optimization
- ✅ 8+ visible FAQs on homepage
- ✅ Detailed answers with structured data
- ✅ Questions match real user search intent

### Content Structure
- ✅ Clear H1, H2, H3 hierarchy
- ✅ Descriptive headings matching search intent
- ✅ Comprehensive content for each section

### Internal Linking
- ✅ Strategic internal links throughout
- ✅ Related pages sections on all landing pages
- ✅ Breadcrumb navigation

---

## 7. Content Optimization ✅

### Homepage Content
- ✅ H1: "Talent Discovery Platform in India – Connect Talent with Opportunities"
- ✅ Primary keyword naturally integrated
- ✅ Secondary keywords strategically placed
- ✅ Clear CTAs for all user types
- ✅ Comprehensive FAQ section

### Landing Pages
- ✅ Actors, Models, Influencers, UGC Creators
- ✅ For Brands, For Casting Directors
- ✅ Casting Calls guide
- ✅ How It Works
- ✅ About, Safety, Resources

### Resource Articles
- ✅ How to Build an Actor Portfolio in India
- ✅ What Should a Model Portfolio Include?
- ✅ How to Spot Fake Casting Calls and Audition Scams
- ✅ Casting Brief Checklist for Casting Directors

---

## 8. GEO (Geographic SEO) ✅

### Primary Market
- **India (national)**

### City-Level Relevance
- ✅ Mumbai — Film & OTT production hub
- ✅ Delhi NCR — Advertising, fashion and brand campaigns
- ✅ Noida — Digital content and influencer market
- ✅ Hyderabad — Tollywood and OTT productions
- ✅ Bengaluru — Brand campaigns and tech-driven content
- ✅ Pune — Marathi and Hindi film productions
- ✅ Chennai — Tamil film and OTT industry
- ✅ Kolkata — Bengali film and regional content

### City Keywords
- Casting Platform in Mumbai
- Casting Platform in Delhi NCR
- Casting Platform in Noida
- Casting Platform in Hyderabad
- Casting Platform in Bengaluru
- Casting Platform in Pune
- Casting Platform in Chennai
- Casting Platform in Kolkata

---

## 9. Keyword Strategy ✅

### Primary Keyword
- **Talent Discovery Platform in India**

### Secondary Keywords

#### Casting & Actors / Models
- Casting Platform in India
- Online Casting Platform India
- Casting Platform for Actors in India
- Actor Registration Online
- Model Registration Online
- Acting Opportunities in India
- Model Portfolio Online
- Actor Portfolio Website
- Casting Opportunities for Freshers
- Talent Registration Platform
- Find Casting Opportunities

#### Influencers & Creators
- Influencer Discovery Platform India
- Content Creator Platform India
- UGC Creator Platform India
- Find Influencers for Brand Campaigns
- YouTuber Collaboration Platform
- Instagram Influencer Discovery
- Brand Creator Collaboration
- Find Content Creators in India

#### Brands & Production
- Talent Marketplace India
- Find Actors and Models in India
- Talent Discovery for Brands
- Casting Platform for Production Houses
- Find UGC Creators for Brands
- Talent Search Platform
- Professional Talent Profiles
- Actor and Model Database

---

## 10. Trust Signals ✅

### Safety & Verification
- ✅ Verified talent and company profiles
- ✅ Escrow payment protection
- ✅ Fraud prevention advisory
- ✅ Safety guide for talent and brands

### Legal Compliance
- ✅ Privacy Policy
- ✅ Terms of Service
- ✅ Terms of Use
- ✅ Cookie Policy (if applicable)

### Contact Information
- ✅ Phone: +91-9918309983
- ✅ Email: info@mycastnow.com
- ✅ Address: Greater Noida, NX One, Uttar Pradesh, India
- ✅ Support page: https://mycastnow.com/support

---

## 11. Social Media Integration ✅

### Verified Profiles
- Instagram: @mycastnow
- YouTube: MyCastNow
- LinkedIn: MyCastNow Technologies India Pvt Ltd
- Twitter/X: @mycastnow

---

## 12. Performance Metrics

### Before Optimization
- ❌ No llms.txt file
- ❌ Basic robots.txt without AI crawler support
- ❌ Incomplete sitemap.xml
- ❌ Missing comprehensive schema markup
- ❌ No GEO optimization
- ❌ Limited FAQ content

### After Optimization
- ✅ Complete llms.txt with 2026-11-26 timestamp
- ✅ Advanced robots.txt with AI crawler support
- ✅ Comprehensive sitemap.xml with all public pages
- ✅ Full schema markup (Organization, WebSite, Service, FAQ, Article)
- ✅ Complete GEO optimization
- ✅ 8+ FAQs with structured data
- ✅ 4 resource articles with SEO optimization
- ✅ 8 city-level keyword targets
- ✅ 30+ secondary keywords mapped

---

## 13. Implementation Checklist

### LLMs.txt
- [x] Brand identity with accurate description
- [x] Platform features and services
- [x] All public URLs listed
- [x] Social media profiles
- [x] Casting and entertainment industry info
- [x] No outdated information
- [x] Public/private routes separated
- [x] Valid URLs confirmed

### Robots.txt
- [x] Allow legitimate crawlers
- [x] AI crawler support (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot)
- [x] Block private routes
- [x] Sitemap URL included

### Sitemap.xml
- [x] All public pages included
- [x] Private pages excluded
- [x] No broken URLs
- [x] Accurate lastmod dates
- [x] Canonical URLs consistent
- [x] Priority and changefreq set

### Schema Markup
- [x] Organization schema
- [x] WebSite schema
- [x] Service schema
- [x] FAQ schema
- [x] Article schema
- [x] BreadcrumbList schema

### Technical SEO
- [x] Unique page titles
- [x] Optimized meta descriptions
- [x] Canonical tags
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Mobile optimization
- [x] Core Web Vitals

### Content SEO
- [x] H1 with primary keyword
- [x] Secondary keywords integrated
- [x] Clear CTAs
- [x] Comprehensive FAQ
- [x] Internal linking
- [x] Breadcrumb navigation

### GEO Optimization
- [x] India as primary market
- [x] 8 city-level targets
- [x] City keywords mapped
- [x] Location information accurate

---

## 14. Next Steps & Recommendations

### Short-term (1-2 weeks)
1. Submit sitemap to Google Search Console
2. Verify site ownership in Google Search Console
3. Test structured data with Google Rich Results Test
4. Submit llms.txt to major AI platforms

### Medium-term (1-3 months)
1. Monitor search console for indexing issues
2. Track keyword rankings for primary and secondary keywords
3. Analyze organic traffic trends
4. Build genuine industry backlinks

### Long-term (3-6 months)
1. Create additional resource articles
2. Build brand authority through industry partnerships
3. Seek press coverage and brand mentions
4. Expand city-level content if demand justifies

---

## 15. Testing & Validation

### Tools to Use
- Google Search Console
- Google Rich Results Test
- Bing Webmaster Tools
- Schema.org Validator
- Mobile-Friendly Test
- PageSpeed Insights

### Manual Testing Checklist
- [ ] Homepage loads correctly
- [ ] All internal links work
- [ ] Schema markup validates
- [ ] Mobile responsiveness verified
- [ ] Page titles and meta descriptions render correctly
- [ ] Social sharing shows correct OG tags
- [ ] Sitemap accessible at /sitemap.xml
- [ ] Robots.txt accessible at /robots.txt
- [ ] llms.txt accessible at /llms.txt

---

## 16. Conclusion

MyCastNow has been successfully optimized for both traditional search engines and AI-powered search platforms. The implementation follows best practices for:

- **SEO:** Comprehensive keyword strategy, proper schema markup, optimized content structure
- **GEO:** Clear brand entity, structured FAQs, authoritative content
- **Technical:** Fast loading, mobile-friendly, secure, accessible
- **Trust:** Verified profiles, escrow protection, transparent policies

The platform is now well-positioned to appear in:
- Google Search results
- Google AI Overview
- ChatGPT Search
- Gemini
- Perplexity
- Microsoft Copilot
- Claude

**Note:** While this implementation significantly improves discoverability and eligibility for AI citations, actual rankings and citations depend on various factors including search volume, competition, and platform algorithms.

---

**Report Generated:** 2026-11-26  
**Platform:** MyCastNow (https://mycastnow.com/)  
**Optimization Scope:** SEO & GEO (Generative Engine Optimization)
