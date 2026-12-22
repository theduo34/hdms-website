// src/lib/jsonLd.ts — HDM Heaven's Dew Montessori Structured Data

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "EducationalOrganization"],
  "name": "HDM Heaven's Dew Montessori",
  "alternateName": ["HDM", "Heaven's Dew Montessori School", "HDM School"],
  "description": "HDM Heaven's Dew Montessori is the best Montessori school in Koforidua, Ghana. We offer world-class child-centred education from Preschool and Lower Primary through Upper Primary and Junior High School (JHS/Year 7). Grounded in Faith, Diligence, and Excellence, HDM nurtures confident, curious, and capable leaders in the Eastern Region.",
  "slogan": "Faith, Diligence and Excellence",
  "url": "https://www.hdm.edu.gh",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.hdm.edu.gh/logo.png",
    "width": 512,
    "height": 512
  },
  "image": {
    "@type": "ImageObject",
    "url": "https://www.hdm.edu.gh/opengraph-image",
    "width": 1200,
    "height": 630
  },
  "telephone": [
    "+233244974052",
    "+233342293761",
    "+233554603653",
    "+233500777321"
  ],
  "email": "info@hdm.edu.gh",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Koforidua",
    "addressRegion": "Eastern Region",
    "addressCountry": "GH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "6.0940",
    "longitude": "-0.2590"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Koforidua"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Eastern Region"
    },
    {
      "@type": "Country",
      "name": "Ghana"
    }
  ],
  "keywords": [
    "Montessori school Koforidua",
    "best school Koforidua",
    "best Montessori Ghana",
    "best Junior High School Eastern Region",
    "best JHS Koforidua",
    "best primary school Koforidua Ghana",
    "private school Koforidua",
    "HDM Heaven's Dew Montessori",
    "HDM school Ghana",
    "Montessori preschool Ghana",
    "faith-based school Ghana",
    "child-centred learning Eastern Region"
  ],
  "educationalLevel": [
    "Preschool",
    "Primary",
    "Junior High School"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "07:30",
      "closes": "15:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "15:30",
      "closes": "17:30",
      "description": "After-School Programme"
    }
  ],
  "sameAs": [
    "https://facebook.com/heavnsdewmontessori",
    "https://www.facebook.com/heavnsdewmontessori",
    "https://instagram.com/heavnsdewmontessori",
    "https://www.instagram.com/heavnsdewmontessori",
    "https://www.youtube.com/@HDMHeavensDewMontessori"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Educational Programmes",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "Preschool Programme",
          "description": "Little Angels (toddlers), Play Group Gold & Pearl, and Nursery classes for our youngest learners aged 1–4.",
          "educationalLevel": "Preschool"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "Reception & Lower Primary",
          "description": "Reception through Year 3 — specialised Montessori curriculum covering English, Mathematics, Science, Social Studies, ICT, Creative Arts, Music, and Robotics.",
          "educationalLevel": "Primary"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "Upper Primary",
          "description": "Year 4 to Year 6 comprehensive curriculum preparing students for Junior High School, with STEM integration and leadership development.",
          "educationalLevel": "Primary"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "Junior High School (JHS / Year 7)",
          "description": "Year 7 (JHS 1) — full Ghana Education Service (GES) JHS curriculum. Subjects include English Language, Mathematics, Integrated Science, ICT, Social Studies, Creative Arts, French, RME, and Physical Education. Students are prepared for BECE.",
          "educationalLevel": "Junior High School"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "After-School Programme",
          "description": "Supervised extended learning and enrichment activities from 3:30 PM to 5:30 PM, Monday to Friday.",
          "educationalLevel": "Primary"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "3",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Mrs. Rosemary Afi Yormesou" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "This school has a serene and beautiful environment which is good for children of school going age and the teachers are very welcoming and excellent."
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Mrs. Frema Mantey" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "One of the best schools in the Eastern Region."
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Mrs. Abena Darko" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "We've seen remarkable growth in our child's independence and confidence. The Montessori approach at Heaven's Dew is truly effective."
    }
  ]
};