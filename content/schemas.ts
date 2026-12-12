import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "headingAccent": z.string(),
        "subheading": z.string(),
        "ctaCall": z.string(),
        "ctaWhatsapp": z.string()
      }),
      "catalog": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "fruitCard": z.object({
          "title": z.string(),
          "description": z.string(),
          "varieties": z.array(z.string()),
          "cta": z.string()
        }),
        "coffeeCard": z.object({
          "title": z.string(),
          "description": z.string(),
          "varieties": z.array(z.string()),
          "cta": z.string()
        })
      }),
      "about": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "body2": z.string(),
        "pullQuote": z.string(),
        "stat1Label": z.string(),
        "stat1Value": z.string(),
        "stat2Label": z.string(),
        "stat2Value": z.string(),
        "stat3Label": z.string(),
        "stat3Value": z.string()
      }),
      "contact": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "phone": z.string(),
        "location": z.string(),
        "whatsappLabel": z.string()
      })
    }),
    catalog: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "fruitSection": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "type": z.string(),
          "description": z.string(),
          "highlights": z.array(z.string()),
          "available": z.boolean()
        }))
      }),
      "coffeeSection": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "type": z.string(),
          "description": z.string(),
          "highlights": z.array(z.string()),
          "available": z.boolean()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "callLabel": z.string(),
        "whatsappLabel": z.string(),
        "inquiryLabel": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "details": z.object({
        "phone": z.string(),
        "phoneHref": z.string(),
        "whatsapp": z.string(),
        "whatsappHref": z.string(),
        "email": z.string(),
        "emailHref": z.string(),
        "location": z.string(),
        "hours": z.string()
      }),
      "form": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "namePlaceholder": z.string(),
        "phonePlaceholder": z.string(),
        "emailPlaceholder": z.string(),
        "messagePlaceholder": z.string(),
        "bulkNote": z.string(),
        "submitLabel": z.string(),
        "successMessage": z.string()
      })
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "story": z.object({
        "heading": z.string(),
        "paragraphs": z.array(z.string()),
        "pullQuote": z.string()
      }),
      "whyGrafted": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "points": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "whoWeSupply": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "customers": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "callLabel": z.string(),
        "whatsappLabel": z.string(),
        "catalogLabel": z.string()
      })
    }),
    pricing: z.object({
      "hero": z.object({
        "title": z.string(),
        "subtitle": z.string()
      }),
      "seedlings": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "category": z.string(),
        "pricePerSeedling": z.number(),
        "unit": z.string(),
        "notes": z.string()
      })),
      "bulkDiscounts": z.array(z.object({
        "id": z.string(),
        "minQty": z.number(),
        "maxQty": z.number(),
        "discountPercent": z.number(),
        "label": z.string()
      })),
      "delivery": z.array(z.object({
        "id": z.string(),
        "zone": z.string(),
        "fee": z.string(),
        "notes": z.string()
      })),
      "cta": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "callLabel": z.string(),
        "whatsappLabel": z.string(),
        "catalogLabel": z.string()
      }),
      "note": z.string()
    })
  }
};
export type Schemas = typeof schemas;