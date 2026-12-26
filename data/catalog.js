// ShineXtra catalogue/config. Payment gateway: secret keys must live on the backend server only, never in this GitHub Pages frontend. The Pay button stays disabled until payment.gatewayApiUrl is set and backend payment verification/webhook is live. Supabase: only Project URL + anon public key here (RLS-protected); service_role key and passwords must NEVER be added.
window.SHINEXTRA = {
  "brand": "ShineXtra",
  "tagline": "Har Safai Mein Extra Shine",
  "location": "Haridwar, Uttarakhand, India",
  "email": "shinextra.india@gmail.com",
  "whatsapp": "917983558954",
  "phone": "+91 79835 58954",
  "heroTitle": "A little extra shine. Every day.",
  "heroText": "Cleaning essentials for homes, workplaces and vehicles. Explore the range and request a retail or bulk quotation.",
  "aboutTitle": "Everyday cleaning, with an extra touch.",
  "aboutText": "ShineXtra is a cleaning-products brand based in Haridwar, Uttarakhand. Our vision is to make dependable cleaning essentials accessible to homes, businesses and professional cleaning teams, with clear product information and honest quotations.",
  "mission": "Build a practical range of cleaning essentials with transparent product information and reliable service.",
  "vision": "Grow from Haridwar into a trusted cleaning-products brand serving customers across India.",
  "institutionalText": "Planning cleaning supply for hotels, schools, hospitals, offices, factories, ashrams or car-care businesses? Tell us your requirements. Suitability and availability will be confirmed before supply.",
  "dealerText": "We welcome expressions of interest from retailers, wholesalers and distributors. Territory, pricing, minimum order, payment and supply terms will be agreed separately.",
  "contactText": "Retail, institutional and dealership enquiries are welcome. Call or WhatsApp +91 79835 58954, email shinextra.india@gmail.com, or send the enquiry form.",
  "footerText": "Cleaning essentials for homes, businesses and institutions — from Haridwar. Har Safai Mein Extra Shine.",
  "products": [
    {
      "id": "floor-cleaner",
      "name": "Hard Surface Cleaner",
      "category": "Home & surfaces",
      "pack": "floor",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Hard-surface cleaner for washable surfaces. Surface suitability is confirmed in your quotation before supply.",
      "phase": 1,
      "color": "#168c6b",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-floor-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "floor-cleaner",
        "name": "Hard Surface Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Hard-surface cleaner for washable surfaces. Surface suitability is confirmed in your quotation before supply.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Pour bottle / bulk container",
        "asset": "assets/floor-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-floor-cleaner-250ml.webp",
        "500 ml": "assets/pack-floor-cleaner-500ml.webp",
        "1 L": "assets/pack-floor-cleaner-1l.webp",
        "5 L": "assets/pack-floor-cleaner-5l.webp"
      }
    },
    {
      "id": "toilet-cleaner",
      "name": "Toilet Bowl Cleaner",
      "category": "Home & surfaces",
      "pack": "toilet",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For routine cleaning of compatible toilet bowls.",
      "phase": 1,
      "color": "#245ca9",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-toilet-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "toilet-cleaner",
        "name": "Toilet Bowl Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "For routine cleaning of compatible toilet bowls.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Toilet-cleaner bottle / bulk format",
        "asset": "assets/toilet-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-toilet-cleaner-250ml.webp",
        "500 ml": "assets/pack-toilet-cleaner-500ml.webp",
        "1 L": "assets/pack-toilet-cleaner-1l.webp",
        "5 L": "assets/pack-toilet-cleaner-5l.webp"
      }
    },
    {
      "id": "white-phenyl",
      "name": "White Phenyl Floor Cleaner",
      "category": "Home & surfaces",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "A traditional white floor-cleaning liquid for suitable washable surfaces.",
      "phase": 1,
      "color": "#52a39a",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-white-phenyl-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "white-phenyl",
        "name": "White Phenyl Floor Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "A traditional white floor-cleaning liquid for suitable washable surfaces.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/white-phenyl.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-white-phenyl-250ml.webp",
        "500 ml": "assets/pack-white-phenyl-500ml.webp",
        "1 L": "assets/pack-white-phenyl-1l.webp",
        "5 L": "assets/pack-white-phenyl-5l.webp"
      }
    },
    {
      "id": "dishwash",
      "name": "Dishwash Gel",
      "category": "Kitchen",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Dishwash gel for kitchen cleaning. Fragrance and final specification are confirmed in your quotation.",
      "phase": 1,
      "color": "#b5a226",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-dishwash-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "dishwash",
        "name": "Dishwash Gel",
        "category": "Kitchen",
        "status": "Available on quotation",
        "description": "Dishwash gel for kitchen cleaning. Fragrance and final specification are confirmed in your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/dishwash.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-dishwash-250ml.webp",
        "500 ml": "assets/pack-dishwash-500ml.webp",
        "1 L": "assets/pack-dishwash-1l.webp",
        "5 L": "assets/pack-dishwash-5l.webp"
      }
    },
    {
      "id": "handwash",
      "name": "Liquid Handwash",
      "category": "Personal care",
      "pack": "pump",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Liquid Handwash available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
      "phase": 1,
      "color": "#ba7193",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-handwash-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "handwash",
        "name": "Liquid Handwash",
        "category": "Personal care",
        "status": "Available on quotation",
        "description": "Liquid Handwash available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Pump / refill format",
        "asset": "assets/handwash.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-handwash-250ml.webp",
        "500 ml": "assets/pack-handwash-500ml.webp",
        "1 L": "assets/pack-handwash-1l.webp",
        "5 L": "assets/pack-handwash-5l.webp"
      }
    },
    {
      "id": "glass-cleaner",
      "name": "Crystal Glass Cleaner",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For cleaning compatible glass and mirrors.",
      "phase": 1,
      "color": "#239ec9",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-glass-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null,
        "5 L": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0,
        "5 L": 0
      },
      "spec": {
        "id": "glass-cleaner",
        "name": "Crystal Glass Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "For cleaning compatible glass and mirrors.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/glass-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-glass-cleaner-250ml.webp",
        "500 ml": "assets/pack-glass-cleaner-500ml.webp",
        "1 L": "assets/pack-glass-cleaner-1l.webp",
        "5 L": "assets/pack-glass-cleaner-5l.webp"
      }
    },
    {
      "id": "multi-cleaner",
      "name": "Non-Acidic Multipurpose Cleaner",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For routine cleaning of compatible washable surfaces.",
      "phase": 1,
      "color": "#558e48",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-multi-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "800 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "800 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "multi-cleaner",
        "name": "Non-Acidic Multipurpose Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "For routine cleaning of compatible washable surfaces.",
        "planned_sizes": [
          "500 ml",
          "800 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/multi-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "800 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-multi-cleaner-250ml.webp",
        "500 ml": "assets/pack-multi-cleaner-500ml.webp",
        "1 L": "assets/pack-multi-cleaner-1l.webp",
        "5 L": "assets/pack-multi-cleaner-5l.webp"
      }
    },
    {
      "id": "car-shampoo",
      "name": "Auto Shine Car Shampoo",
      "category": "Automobile",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For routine exterior washing of compatible automotive finishes.",
      "phase": 1,
      "color": "#426cc0",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-car-shampoo-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "car-shampoo",
        "name": "Auto Shine Car Shampoo",
        "category": "Automobile",
        "status": "Available on quotation",
        "description": "For routine exterior washing of compatible automotive finishes.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/car-shampoo.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-car-shampoo-250ml.webp",
        "500 ml": "assets/pack-car-shampoo-500ml.webp",
        "1 L": "assets/pack-car-shampoo-1l.webp",
        "5 L": "assets/pack-car-shampoo-5l.webp"
      }
    },
    {
      "id": "black-phenyl",
      "name": "Black Phenyl Floor Cleaner",
      "category": "Home & surfaces",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Traditional black phenyl cleaner. Compatibility and precautions are confirmed with your quotation.",
      "phase": 2,
      "color": "#62554d",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-black-phenyl-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "450 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "450 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "black-phenyl",
        "name": "Black Phenyl Floor Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Traditional black phenyl cleaner. Compatibility and precautions are confirmed with your quotation.",
        "planned_sizes": [
          "450 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/black-phenyl.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "450 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-black-phenyl-250ml.webp",
        "500 ml": "assets/pack-black-phenyl-500ml.webp",
        "1 L": "assets/pack-black-phenyl-1l.webp",
        "5 L": "assets/pack-black-phenyl-5l.webp"
      }
    },
    {
      "id": "bathroom-cleaner",
      "name": "Bathroom & Tile Cleaner",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For compatible bathroom surfaces and tiles.",
      "phase": 2,
      "color": "#7566b5",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-bathroom-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "bathroom-cleaner",
        "name": "Bathroom & Tile Cleaner",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "For compatible bathroom surfaces and tiles.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/bathroom-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-bathroom-cleaner-250ml.webp",
        "500 ml": "assets/pack-bathroom-cleaner-500ml.webp",
        "1 L": "assets/pack-bathroom-cleaner-1l.webp",
        "5 L": "assets/pack-bathroom-cleaner-5l.webp"
      }
    },
    {
      "id": "kitchen-cleaner",
      "name": "Kitchen Surface Cleaner",
      "category": "Kitchen",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For routine cleaning of compatible kitchen surfaces.",
      "phase": 2,
      "color": "#e09836",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-kitchen-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "kitchen-cleaner",
        "name": "Kitchen Surface Cleaner",
        "category": "Kitchen",
        "status": "Available on quotation",
        "description": "For routine cleaning of compatible kitchen surfaces.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/kitchen-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-kitchen-cleaner-250ml.webp",
        "500 ml": "assets/pack-kitchen-cleaner-500ml.webp",
        "1 L": "assets/pack-kitchen-cleaner-1l.webp",
        "5 L": "assets/pack-kitchen-cleaner-5l.webp"
      }
    },
    {
      "id": "cotton-detergent",
      "name": "Cotton Liquid Detergent",
      "category": "Laundry",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For compatible cotton and polyester laundry.",
      "phase": 2,
      "color": "#4c78cb",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-cotton-detergent-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "cotton-detergent",
        "name": "Cotton Liquid Detergent",
        "category": "Laundry",
        "status": "Available on quotation",
        "description": "For compatible cotton and polyester laundry.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/cotton-detergent.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-cotton-detergent-250ml.webp",
        "500 ml": "assets/pack-cotton-detergent-500ml.webp",
        "1 L": "assets/pack-cotton-detergent-1l.webp",
        "5 L": "assets/pack-cotton-detergent-5l.webp"
      }
    },
    {
      "id": "wool-detergent",
      "name": "Woollen Liquid Detergent",
      "category": "Laundry",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "For compatible wool and delicate fabrics; follow garment care labels.",
      "phase": 2,
      "color": "#9f76b6",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-wool-detergent-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "wool-detergent",
        "name": "Woollen Liquid Detergent",
        "category": "Laundry",
        "status": "Available on quotation",
        "description": "For compatible wool and delicate fabrics; follow garment care labels.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/wool-detergent.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-wool-detergent-250ml.webp",
        "500 ml": "assets/pack-wool-detergent-500ml.webp",
        "1 L": "assets/pack-wool-detergent-1l.webp",
        "5 L": "assets/pack-wool-detergent-5l.webp"
      }
    },
    {
      "id": "baby-laundry",
      "name": "Liquid Detergent – Baby Laundry",
      "category": "Laundry",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Liquid detergent for baby laundry. Suitability and final specification are confirmed in your quotation before supply.",
      "phase": 3,
      "color": "#dc9c9d",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-baby-laundry-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0
      },
      "spec": {
        "id": "baby-laundry",
        "name": "Liquid Detergent – Baby Laundry",
        "category": "Laundry",
        "status": "Available on quotation",
        "description": "Liquid detergent for baby laundry. Suitability and final specification are confirmed in your quotation before supply.",
        "planned_sizes": [
          "500 ml",
          "1 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/baby-laundry.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-baby-laundry-250ml.webp",
        "500 ml": "assets/pack-baby-laundry-500ml.webp",
        "1 L": "assets/pack-baby-laundry-1l.webp",
        "5 L": "assets/pack-baby-laundry-5l.webp"
      }
    },
    {
      "id": "fabric-whitener",
      "name": "Fabric Whitener",
      "category": "Laundry",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Whitening laundry aid for suitable fabrics. Final specification is confirmed with your quotation.",
      "phase": 2,
      "color": "#80a0bc",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-fabric-whitener-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null,
        "1 L": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0,
        "1 L": 0
      },
      "spec": {
        "id": "fabric-whitener",
        "name": "Fabric Whitener",
        "category": "Laundry",
        "status": "Available on quotation",
        "description": "Whitening laundry aid for suitable fabrics. Final specification is confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "1 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/fabric-whitener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml",
        "1 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-fabric-whitener-250ml.webp",
        "500 ml": "assets/pack-fabric-whitener-500ml.webp",
        "1 L": "assets/pack-fabric-whitener-1l.webp",
        "5 L": "assets/pack-fabric-whitener-5l.webp"
      }
    },
    {
      "id": "fabric-conditioner",
      "name": "Fabric Conditioner",
      "category": "Laundry",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Rinse-cycle fabric care product. Final specification is confirmed with your quotation.",
      "phase": 2,
      "color": "#a57cb5",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-fabric-conditioner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "fabric-conditioner",
        "name": "Fabric Conditioner",
        "category": "Laundry",
        "status": "Available on quotation",
        "description": "Rinse-cycle fabric care product. Final specification is confirmed with your quotation.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/fabric-conditioner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-fabric-conditioner-250ml.webp",
        "500 ml": "assets/pack-fabric-conditioner-500ml.webp",
        "1 L": "assets/pack-fabric-conditioner-1l.webp",
        "5 L": "assets/pack-fabric-conditioner-5l.webp"
      }
    },
    {
      "id": "metal-cleaner",
      "name": "Metal Cleaner",
      "category": "Industrial & institutional",
      "pack": "bottle",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Metal cleaner for selected compatible metal surfaces. Surface compatibility is confirmed in your quotation before use.",
      "phase": 2,
      "color": "#7d8991",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-metal-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "metal-cleaner",
        "name": "Metal Cleaner",
        "category": "Industrial & institutional",
        "status": "Available on quotation",
        "description": "Metal cleaner for selected compatible metal surfaces. Surface compatibility is confirmed in your quotation before use.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/metal-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-metal-cleaner-250ml.webp",
        "500 ml": "assets/pack-metal-cleaner-500ml.webp",
        "1 L": "assets/pack-metal-cleaner-1l.webp",
        "5 L": "assets/pack-metal-cleaner-5l.webp"
      }
    },
    {
      "id": "windshield",
      "name": "Windshield Cleaner",
      "category": "Automobile",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Windshield cleaner for compatible automotive glass. Suitability is confirmed with your quotation.",
      "phase": 2,
      "color": "#388db6",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-windshield-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "1 L": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "1 L": 0,
        "5 L": 0
      },
      "spec": {
        "id": "windshield",
        "name": "Windshield Cleaner",
        "category": "Automobile",
        "status": "Available on quotation",
        "description": "Windshield cleaner for compatible automotive glass. Suitability is confirmed with your quotation.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/windshield.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "1 L",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-windshield-250ml.webp",
        "500 ml": "assets/pack-windshield-500ml.webp",
        "1 L": "assets/pack-windshield-1l.webp",
        "5 L": "assets/pack-windshield-5l.webp"
      }
    },
    {
      "id": "room-freshener",
      "name": "Room Freshener – Alcoholic Regular",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
      "phase": 2,
      "color": "#9f78bf",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-room-freshener-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0
      },
      "spec": {
        "id": "room-freshener",
        "name": "Room Freshener – Alcoholic Regular",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/room-freshener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml"
      ],
      "packImages": {
        "250 ml": "assets/pack-room-freshener-250ml.webp",
        "500 ml": "assets/pack-room-freshener-500ml.webp",
        "1 L": "assets/pack-room-freshener-1l.webp",
        "5 L": "assets/pack-room-freshener-5l.webp"
      }
    },
    {
      "id": "premium-freshener",
      "name": "Room Freshener – Alcoholic Premium",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Premium room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
      "phase": 3,
      "color": "#b48c45",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-premium-freshener-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "250 ml": null,
        "500 ml": null
      },
      "discountBySize": {
        "250 ml": 0,
        "500 ml": 0
      },
      "spec": {
        "id": "premium-freshener",
        "name": "Room Freshener – Alcoholic Premium",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Premium room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/premium-freshener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "250 ml",
        "500 ml"
      ],
      "packImages": {
        "250 ml": "assets/pack-premium-freshener-250ml.webp",
        "500 ml": "assets/pack-premium-freshener-500ml.webp",
        "1 L": "assets/pack-premium-freshener-1l.webp",
        "5 L": "assets/pack-premium-freshener-5l.webp"
      }
    },
    {
      "id": "industrial-cleaner",
      "name": "Industrial Master Cleaner IPHP10",
      "category": "Industrial & institutional",
      "pack": "can",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Industrial cleaner for evaluated commercial cleaning applications. Suitability is confirmed before supply.",
      "phase": 2,
      "color": "#3d6269",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-industrial-cleaner-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "5 L": null,
        "20 L": null
      },
      "discountBySize": {
        "5 L": 0,
        "20 L": 0
      },
      "spec": {
        "id": "industrial-cleaner",
        "name": "Industrial Master Cleaner IPHP10",
        "category": "Industrial & institutional",
        "status": "Available on quotation",
        "description": "Industrial cleaner for evaluated commercial cleaning applications. Suitability is confirmed before supply.",
        "planned_sizes": [
          "5 L",
          "20 L"
        ],
        "planned_pack_format": "Bulk container",
        "asset": "assets/industrial-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [
        "5 L",
        "20 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-industrial-cleaner-250ml.webp",
        "500 ml": "assets/pack-industrial-cleaner-500ml.webp",
        "1 L": "assets/pack-industrial-cleaner-1l.webp",
        "5 L": "assets/pack-industrial-cleaner-5l.webp"
      }
    },
    {
      "id": "hotel-bodywash",
      "name": "Hotel-Grade Shower Gel",
      "category": "Personal care",
      "pack": "pump",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Hotel-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
      "phase": 3,
      "color": "#81a68e",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-hotel-bodywash-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "5 L": 0
      },
      "spec": {
        "id": "hotel-bodywash",
        "name": "Hotel-Grade Shower Gel",
        "category": "Personal care",
        "status": "Available on quotation",
        "description": "Hotel-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Pump / refill format",
        "asset": "assets/hotel-bodywash.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-hotel-bodywash-250ml.webp",
        "500 ml": "assets/pack-hotel-bodywash-500ml.webp",
        "1 L": "assets/pack-hotel-bodywash-1l.webp",
        "5 L": "assets/pack-hotel-bodywash-5l.webp"
      }
    },
    {
      "id": "hotel-shampoo",
      "name": "Hotel-Grade Shampoo",
      "category": "Personal care",
      "pack": "pump",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Hotel-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
      "phase": 3,
      "color": "#82a6bd",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-hotel-shampoo-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "500 ml": null,
        "5 L": null
      },
      "discountBySize": {
        "500 ml": 0,
        "5 L": 0
      },
      "spec": {
        "id": "hotel-shampoo",
        "name": "Hotel-Grade Shampoo",
        "category": "Personal care",
        "status": "Available on quotation",
        "description": "Hotel-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Pump / refill format",
        "asset": "assets/hotel-shampoo.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Intended use and target surface or material",
          "Product grade and compatible materials",
          "Final format, net quantity, instructions and precautions",
          "Batch quality and applicable documentation",
          "Price, MOQ, freight and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [
        "500 ml",
        "5 L"
      ],
      "packImages": {
        "250 ml": "assets/pack-hotel-shampoo-250ml.webp",
        "500 ml": "assets/pack-hotel-shampoo-500ml.webp",
        "1 L": "assets/pack-hotel-shampoo-1l.webp",
        "5 L": "assets/pack-hotel-shampoo-5l.webp"
      }
    },
    {
      "id": "room-freshener-nonalcohol",
      "name": "Room Freshener – Non-Alcoholic Regular",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Non-alcoholic room freshener for indoor spaces. Formulation and fragrance are confirmed with your quotation.",
      "phase": 3,
      "color": "#4b9375",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-room-freshener-nonalcohol-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "Pack size to confirm": null
      },
      "discountBySize": {
        "Pack size to confirm": 0
      },
      "spec": {
        "id": "room-freshener-nonalcohol",
        "name": "Room Freshener – Non-Alcoholic Regular",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Non-alcoholic room freshener for indoor spaces. Formulation and fragrance are confirmed with your quotation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/room-freshener-nonalcohol.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-room-freshener-nonalcohol-250ml.webp",
        "500 ml": "assets/pack-room-freshener-nonalcohol-500ml.webp",
        "1 L": "assets/pack-room-freshener-nonalcohol-1l.webp",
        "5 L": "assets/pack-room-freshener-nonalcohol-5l.webp"
      }
    },
    {
      "id": "premium-freshener-nonalcohol",
      "name": "Room Freshener – Non-Alcoholic Premium",
      "category": "Home & surfaces",
      "pack": "spray",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "Premium non-alcoholic room freshener. Formulation and fragrance are confirmed with your quotation.",
      "phase": 3,
      "color": "#4b9375",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-premium-freshener-nonalcohol-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "Pack size to confirm": null
      },
      "discountBySize": {
        "Pack size to confirm": 0
      },
      "spec": {
        "id": "premium-freshener-nonalcohol",
        "name": "Room Freshener – Non-Alcoholic Premium",
        "category": "Home & surfaces",
        "status": "Available on quotation",
        "description": "Premium non-alcoholic room freshener. Formulation and fragrance are confirmed with your quotation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/premium-freshener-nonalcohol.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-premium-freshener-nonalcohol-250ml.webp",
        "500 ml": "assets/pack-premium-freshener-nonalcohol-500ml.webp",
        "1 L": "assets/pack-premium-freshener-nonalcohol-1l.webp",
        "5 L": "assets/pack-premium-freshener-nonalcohol-5l.webp"
      }
    },
    {
      "id": "bodywash-premium",
      "name": "High-Grade Shower Gel",
      "category": "Personal care",
      "pack": "pump",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "High-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
      "phase": 3,
      "color": "#4b9375",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-bodywash-premium-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "Pack size to confirm": null
      },
      "discountBySize": {
        "Pack size to confirm": 0
      },
      "spec": {
        "id": "bodywash-premium",
        "name": "High-Grade Shower Gel",
        "category": "Personal care",
        "status": "Available on quotation",
        "description": "High-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/bodywash-premium.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-bodywash-premium-250ml.webp",
        "500 ml": "assets/pack-bodywash-premium-500ml.webp",
        "1 L": "assets/pack-bodywash-premium-1l.webp",
        "5 L": "assets/pack-bodywash-premium-5l.webp"
      }
    },
    {
      "id": "shampoo-premium",
      "name": "High-Grade Shampoo",
      "category": "Personal care",
      "pack": "pump",
      "sizes": [
        "250 ml",
        "500 ml",
        "1 L",
        "5 L"
      ],
      "description": "High-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
      "phase": 3,
      "color": "#4b9375",
      "status": "Available on quotation",
      "price": null,
      "image": "assets/pack-shampoo-premium-500ml.webp",
      "development": "Available on quotation — final specification confirmed with your quote.",
      "mrpBySize": {
        "Pack size to confirm": null
      },
      "discountBySize": {
        "Pack size to confirm": 0
      },
      "spec": {
        "id": "shampoo-premium",
        "name": "High-Grade Shampoo",
        "category": "Personal care",
        "status": "Available on quotation",
        "description": "High-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/shampoo-premium.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": null,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Available on quotation",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-shampoo-premium-250ml.webp",
        "500 ml": "assets/pack-shampoo-premium-500ml.webp",
        "1 L": "assets/pack-shampoo-premium-1l.webp",
        "5 L": "assets/pack-shampoo-premium-5l.webp"
      }
    }
  ],
  "pricingNote": "Price on quotation — share quantity and city for best rates. Final specification, pack, freight and applicable tax are confirmed in your quotation before order acceptance.",
  "payment": {
    "enabled": false,
    "gatewayApiUrl": "",
    "provider": "upi-gateway"
  },
  "supabase": {
    "url": "https://csklgnavasonxdubdnql.supabase.co",
    "anonKey": "sb_publishable_xOkxRq0aCC_O6jcCUMtMGg_x8uMODn7"
  }
};
