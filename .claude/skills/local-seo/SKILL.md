---
name: local-seo
description: Optimize websites for local search and Google Maps rankings. Use this skill when building pages for local businesses like dental practices, restaurants, law firms, etc. Implements schema markup, local keywords, and Google Business optimization.
---

# Local SEO Skill

Optimize websites for local search visibility. Help local businesses rank for "near me" searches and Google Maps results.

## Local SEO Fundamentals

### The Local Pack
The "Local Pack" or "Map Pack" is the box of 3 local business listings that appears at the top of Google search results for local queries. Getting into this pack is the #1 goal for local businesses.

### Ranking Factors
1. **Google Business Profile** - Completeness, reviews, posts
2. **On-Page SEO** - NAP consistency, local keywords, schema
3. **Reviews** - Quantity, quality, recency, responses
4. **Citations** - Consistent business info across directories
5. **Local Content** - City/neighborhood mentions, local relevance

## On-Page Local SEO

### Title Tags
Format: `[Primary Service] in [City], [State] | [Business Name]`

Examples:
- `Dentist in Royal Oak, MI | Parkview Dental`
- `Family Dentistry Royal Oak | Parkview Dental`
- `Emergency Dental Care in Royal Oak, Michigan`

### Meta Descriptions
Include:
- City/location name
- Primary service
- Call to action
- Phone number (optional but helps CTR)

Example:
```
Parkview Dental offers gentle family dentistry in Royal Oak, MI. New patients welcome! Book your visit today or call (248) 541-0770.
```

### Header Tags (H1, H2, H3)
- H1: Include city name naturally
- H2s: Include service + location variations
- Don't stuff keywords - keep it natural

Good: `Your Trusted Dentist in Royal Oak`
Bad: `Royal Oak Dentist | Dentist Royal Oak MI | Best Royal Oak Dental`

### Content Requirements
Every local business page should mention:
- City name (3-5 times naturally)
- Neighborhood names if applicable
- Nearby landmarks or cross-streets
- Service area / "serving [City] and surrounding areas"
- Full address at least once in content

## NAP Consistency

**NAP = Name, Address, Phone**

Must be EXACTLY the same everywhere:
- Website footer
- Contact page
- Google Business Profile
- All directory listings
- Social media profiles

Example of inconsistency problems:
- "123 Main St" vs "123 Main Street" vs "123 Main St."
- "(248) 541-0770" vs "248-541-0770" vs "248.541.0770"

Pick ONE format and use it everywhere.

## Schema Markup (Structured Data)

### LocalBusiness Schema
Add to every page (in `<head>` or at bottom of `<body>`):

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Parkview Dental",
  "image": "https://parkviewdentalmi.com/images/office.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3400 Crooks Road",
    "addressLocality": "Royal Oak",
    "addressRegion": "MI",
    "postalCode": "48073",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 42.XXXXX,
    "longitude": -83.XXXXX
  },
  "telephone": "+1-248-541-0770",
  "url": "https://parkviewdentalmi.com",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
      "opens": "08:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Friday",
      "opens": "08:00",
      "closes": "14:00"
    }
  ],
  "priceRange": "$$",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "189"
  }
}
</script>
```

### Additional Schema Types for Dental
- `MedicalBusiness`
- `Dentist`
- `LocalBusiness`
- `Service` (for individual services)
- `Review` (for testimonials)

## Google Maps Embed

Always include an embedded Google Map on contact page:
- Use the Google Maps Embed API or iframe
- Center on exact business location
- Include the business name in the embed

```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!..."
  width="100%"
  height="300"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  title="Parkview Dental location in Royal Oak, MI">
</iframe>
```

## Local Keywords to Target

### Primary Keywords (high intent)
- `[service] in [city]` - "dentist in Royal Oak"
- `[city] [service]` - "Royal Oak dentist"
- `[service] near me` - handled by Google based on location

### Secondary Keywords
- `best [service] in [city]`
- `[service] [city] [state]`
- `[neighborhood] [service]`
- `emergency [service] [city]`

### Long-tail Keywords
- `family dentist accepting new patients Royal Oak`
- `same day dental appointment Royal Oak MI`
- `dental implants cost Royal Oak Michigan`

## Footer Best Practices

Every page footer should include:
```
[Business Name]
[Full Street Address]
[City], [State] [ZIP]
[Phone Number - clickable]
[Hours Summary]
[Service Area]: Serving Royal Oak, Birmingham, Troy, and surrounding areas
```

## Technical SEO Checklist

- [ ] Mobile-friendly (Google's #1 ranking factor)
- [ ] Fast load time (<3 seconds)
- [ ] HTTPS enabled
- [ ] XML sitemap submitted to Google Search Console
- [ ] robots.txt allows crawling
- [ ] No duplicate content issues
- [ ] Alt text on images includes location when relevant
- [ ] Internal linking between service pages

## Local Link Building Opportunities

Suggest to clients:
- Chamber of Commerce membership
- Local business directories (Yelp, BBB, Healthgrades)
- Sponsor local events/sports teams
- Partner with complementary businesses
- Local news/blog features

## Review Strategy

Reviews are crucial for local SEO:
- Ask happy patients to leave Google reviews
- Respond to ALL reviews (positive and negative)
- Never buy fake reviews
- Use review schema to display stars in search results
