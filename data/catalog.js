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
      "status": "Ready to order",
      "price": 69,
      "image": "assets/pack-floor-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 89,
        "500 ml": 120,
        "1 L": 199,
        "5 L": 699
      },
      "discountBySize": {
        "250 ml": 33.71,
        "500 ml": 42.5,
        "1 L": 40.2,
        "5 L": 42.92
      },
      "spec": {
        "id": "floor-cleaner",
        "name": "Hard Surface Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Hard-surface cleaner for washable surfaces. Surface suitability is confirmed in your quotation before supply.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Pour bottle / bulk container",
        "asset": "assets/floor-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 69,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 59,
        "500 ml": 69,
        "1 L": 119,
        "5 L": 399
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
      "status": "Ready to order",
      "price": 79,
      "image": "assets/pack-toilet-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 65,
        "500 ml": 120,
        "1 L": 220,
        "5 L": 799
      },
      "discountBySize": {
        "250 ml": 24.62,
        "500 ml": 34.17,
        "1 L": 41.36,
        "5 L": 43.8
      },
      "spec": {
        "id": "toilet-cleaner",
        "name": "Toilet Bowl Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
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
        "price": 79,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 49,
        "500 ml": 79,
        "1 L": 129,
        "5 L": 449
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
      "status": "Ready to order",
      "price": 59,
      "image": "assets/pack-white-phenyl-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 79,
        "500 ml": 89,
        "1 L": 120,
        "5 L": 349
      },
      "discountBySize": {
        "250 ml": 37.97,
        "500 ml": 33.71,
        "1 L": 34.17,
        "5 L": 20.06
      },
      "spec": {
        "id": "white-phenyl",
        "name": "White Phenyl Floor Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "A traditional white floor-cleaning liquid for suitable washable surfaces.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/white-phenyl.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 59,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 49,
        "500 ml": 59,
        "1 L": 79,
        "5 L": 279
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
      "status": "Ready to order",
      "price": 89,
      "image": "assets/pack-dishwash-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 65,
        "500 ml": 120,
        "1 L": 249,
        "5 L": 899
      },
      "discountBySize": {
        "250 ml": 24.62,
        "500 ml": 25.83,
        "1 L": 32.13,
        "5 L": 22.25
      },
      "spec": {
        "id": "dishwash",
        "name": "Dishwash Gel",
        "category": "Kitchen",
        "status": "Ready to order",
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
        "price": 89,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 49,
        "500 ml": 89,
        "1 L": 169,
        "5 L": 699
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-handwash-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 129,
        "500 ml": 179,
        "1 L": 279,
        "5 L": 1079
      },
      "discountBySize": {
        "250 ml": 31.01,
        "500 ml": 33.52,
        "1 L": 35.84,
        "5 L": 35.22
      },
      "spec": {
        "id": "handwash",
        "name": "Liquid Handwash",
        "category": "Personal care",
        "status": "Ready to order",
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
        "price": 119,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 89,
        "500 ml": 119,
        "1 L": 179,
        "5 L": 699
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
      "status": "Ready to order",
      "price": 79,
      "image": "assets/pack-glass-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 75,
        "500 ml": 120,
        "1 L": 129,
        "5 L": 399
      },
      "discountBySize": {
        "250 ml": 34.67,
        "500 ml": 34.17,
        "1 L": 31.01,
        "5 L": 42.61
      },
      "spec": {
        "id": "glass-cleaner",
        "name": "Crystal Glass Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "For cleaning compatible glass and mirrors.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/glass-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 79,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 49,
        "500 ml": 79,
        "1 L": 89,
        "5 L": 229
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
      "status": "Ready to order",
      "price": 99,
      "image": "assets/pack-multi-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 149,
        "1 L": 229,
        "5 L": 799
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.56,
        "1 L": 34.93,
        "5 L": 25.03
      },
      "spec": {
        "id": "multi-cleaner",
        "name": "Non-Acidic Multipurpose Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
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
        "price": 99,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 99,
        "1 L": 149,
        "5 L": 599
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-car-shampoo-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 249,
        "5 L": 999
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 32.13,
        "5 L": 30.03
      },
      "spec": {
        "id": "car-shampoo",
        "name": "Auto Shine Car Shampoo",
        "category": "Automobile",
        "status": "Ready to order",
        "description": "For routine exterior washing of compatible automotive finishes.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/car-shampoo.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 169,
        "5 L": 699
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
      "status": "Ready to order",
      "price": 69,
      "image": "assets/pack-black-phenyl-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 89,
        "500 ml": 99,
        "1 L": 149,
        "5 L": 599
      },
      "discountBySize": {
        "250 ml": 33.71,
        "500 ml": 30.3,
        "1 L": 33.56,
        "5 L": 41.74
      },
      "spec": {
        "id": "black-phenyl",
        "name": "Black Phenyl Floor Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Traditional black phenyl cleaner. Compatibility and precautions are confirmed with your quotation.",
        "planned_sizes": [
          "450 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/black-phenyl.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 69,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 59,
        "500 ml": 69,
        "1 L": 99,
        "5 L": 379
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
      "status": "Ready to order",
      "price": 89,
      "image": "assets/pack-bathroom-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 120,
        "1 L": 199,
        "5 L": 879
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 25.83,
        "1 L": 35.18,
        "5 L": 43.23
      },
      "spec": {
        "id": "bathroom-cleaner",
        "name": "Bathroom & Tile Cleaner",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "For compatible bathroom surfaces and tiles.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/bathroom-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 89,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 89,
        "1 L": 129,
        "5 L": 499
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
      "status": "Ready to order",
      "price": 79,
      "image": "assets/pack-kitchen-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 119,
        "1 L": 179,
        "5 L": 699
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.61,
        "1 L": 33.52,
        "5 L": 35.77
      },
      "spec": {
        "id": "kitchen-cleaner",
        "name": "Kitchen Surface Cleaner",
        "category": "Kitchen",
        "status": "Ready to order",
        "description": "For routine cleaning of compatible kitchen surfaces.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/kitchen-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 79,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 79,
        "1 L": 119,
        "5 L": 449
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
      "status": "Ready to order",
      "price": 99,
      "image": "assets/pack-cotton-detergent-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 149,
        "1 L": 189,
        "5 L": 999
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.56,
        "1 L": 26.46,
        "5 L": 45.05
      },
      "spec": {
        "id": "cotton-detergent",
        "name": "Cotton Liquid Detergent",
        "category": "Laundry",
        "status": "Ready to order",
        "description": "For compatible cotton and polyester laundry.",
        "planned_sizes": [
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/cotton-detergent.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 99,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 99,
        "1 L": 139,
        "5 L": 569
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
      "status": "Ready to order",
      "price": 99,
      "image": "assets/pack-wool-detergent-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 149,
        "1 L": 189,
        "5 L": 999
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.56,
        "1 L": 26.46,
        "5 L": 45.05
      },
      "spec": {
        "id": "wool-detergent",
        "name": "Woollen Liquid Detergent",
        "category": "Laundry",
        "status": "Ready to order",
        "description": "For compatible wool and delicate fabrics; follow garment care labels.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/wool-detergent.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 99,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 99,
        "1 L": 139,
        "5 L": 569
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
      "status": "Ready to order",
      "price": 99,
      "image": "assets/pack-baby-laundry-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 149,
        "1 L": 229,
        "5 L": 899
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.56,
        "1 L": 34.93,
        "5 L": 33.37
      },
      "spec": {
        "id": "baby-laundry",
        "name": "Liquid Detergent – Baby Laundry",
        "category": "Laundry",
        "status": "Ready to order",
        "description": "Liquid detergent for baby laundry. Suitability and final specification are confirmed in your quotation before supply.",
        "planned_sizes": [
          "500 ml",
          "1 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/baby-laundry.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 99,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 99,
        "1 L": 149,
        "5 L": 599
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
      "status": "Ready to order",
      "price": 69,
      "image": "assets/pack-fabric-whitener-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 89,
        "500 ml": 99,
        "1 L": 149,
        "5 L": 499
      },
      "discountBySize": {
        "250 ml": 33.71,
        "500 ml": 30.3,
        "1 L": 33.56,
        "5 L": 30.06
      },
      "spec": {
        "id": "fabric-whitener",
        "name": "Fabric Whitener",
        "category": "Laundry",
        "status": "Ready to order",
        "description": "Whitening laundry aid for suitable fabrics. Final specification is confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml",
          "1 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/fabric-whitener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 69,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 59,
        "500 ml": 69,
        "1 L": 99,
        "5 L": 359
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
      "status": "Ready to order",
      "price": 129,
      "image": "assets/pack-fabric-conditioner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 129,
        "500 ml": 199,
        "1 L": 349,
        "5 L": 1499
      },
      "discountBySize": {
        "250 ml": 31.01,
        "500 ml": 35.18,
        "1 L": 34.38,
        "5 L": 40.03
      },
      "spec": {
        "id": "fabric-conditioner",
        "name": "Fabric Conditioner",
        "category": "Laundry",
        "status": "Ready to order",
        "description": "Rinse-cycle fabric care product. Final specification is confirmed with your quotation.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/fabric-conditioner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 129,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 89,
        "500 ml": 129,
        "1 L": 229,
        "5 L": 899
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-metal-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 299,
        "5 L": 1199
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 33.44,
        "5 L": 33.36
      },
      "spec": {
        "id": "metal-cleaner",
        "name": "Metal Cleaner",
        "category": "Industrial & institutional",
        "status": "Ready to order",
        "description": "Metal cleaner for selected compatible metal surfaces. Surface compatibility is confirmed in your quotation before use.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Bottle / bulk format",
        "asset": "assets/metal-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 199,
        "5 L": 799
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
      "status": "Ready to order",
      "price": 59,
      "image": "assets/pack-windshield-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 79,
        "500 ml": 89,
        "1 L": 99,
        "5 L": 349
      },
      "discountBySize": {
        "250 ml": 37.97,
        "500 ml": 33.71,
        "1 L": 30.3,
        "5 L": 34.38
      },
      "spec": {
        "id": "windshield",
        "name": "Windshield Cleaner",
        "category": "Automobile",
        "status": "Ready to order",
        "description": "Windshield cleaner for compatible automotive glass. Suitability is confirmed with your quotation.",
        "planned_sizes": [
          "500 ml",
          "1 L",
          "5 L"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/windshield.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 59,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 49,
        "500 ml": 59,
        "1 L": 69,
        "5 L": 239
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
      "status": "Ready to order",
      "price": 299,
      "image": "assets/pack-room-freshener-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 279,
        "500 ml": 449,
        "1 L": 799,
        "5 L": 2999
      },
      "discountBySize": {
        "250 ml": 35.84,
        "500 ml": 33.41,
        "1 L": 37.55,
        "5 L": 30.01
      },
      "spec": {
        "id": "room-freshener",
        "name": "Room Freshener – Alcoholic Regular",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/room-freshener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 299,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 179,
        "500 ml": 299,
        "1 L": 499,
        "5 L": 2099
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
      "status": "Ready to order",
      "price": 349,
      "image": "assets/pack-premium-freshener-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 299,
        "500 ml": 499,
        "1 L": 799,
        "5 L": 3299
      },
      "discountBySize": {
        "250 ml": 33.44,
        "500 ml": 30.06,
        "1 L": 31.29,
        "5 L": 30.31
      },
      "spec": {
        "id": "premium-freshener",
        "name": "Room Freshener – Alcoholic Premium",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Premium room freshener for indoor spaces. Fragrance and final specification are confirmed with your quotation.",
        "planned_sizes": [
          "250 ml",
          "500 ml"
        ],
        "planned_pack_format": "Trigger spray / refill format",
        "asset": "assets/premium-freshener.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 349,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 199,
        "500 ml": 349,
        "1 L": 549,
        "5 L": 2299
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
      "status": "Ready to order",
      "price": 79,
      "image": "assets/pack-industrial-cleaner-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 99,
        "500 ml": 119,
        "1 L": 179,
        "5 L": 699
      },
      "discountBySize": {
        "250 ml": 30.3,
        "500 ml": 33.61,
        "1 L": 33.52,
        "5 L": 35.77
      },
      "spec": {
        "id": "industrial-cleaner",
        "name": "Industrial Master Cleaner IPHP10",
        "category": "Industrial & institutional",
        "status": "Ready to order",
        "description": "Industrial cleaner for evaluated commercial cleaning applications. Suitability is confirmed before supply.",
        "planned_sizes": [
          "5 L",
          "20 L"
        ],
        "planned_pack_format": "Bulk container",
        "asset": "assets/industrial-cleaner.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 79,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 69,
        "500 ml": 79,
        "1 L": 119,
        "5 L": 449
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-hotel-bodywash-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 249,
        "5 L": 999
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 32.13,
        "5 L": 30.03
      },
      "spec": {
        "id": "hotel-bodywash",
        "name": "Hotel-Grade Shower Gel",
        "category": "Personal care",
        "status": "Ready to order",
        "description": "Hotel-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Pump / refill format",
        "asset": "assets/hotel-bodywash.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 169,
        "5 L": 699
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-hotel-shampoo-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 249,
        "5 L": 999
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 32.13,
        "5 L": 30.03
      },
      "spec": {
        "id": "hotel-shampoo",
        "name": "Hotel-Grade Shampoo",
        "category": "Personal care",
        "status": "Ready to order",
        "description": "Hotel-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [
          "500 ml",
          "5 L"
        ],
        "planned_pack_format": "Pump / refill format",
        "asset": "assets/hotel-shampoo.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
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
        "status": "Ready to order",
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
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 169,
        "5 L": 699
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
      "status": "Ready to order",
      "price": 229,
      "image": "assets/pack-room-freshener-nonalcohol-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 229,
        "500 ml": 349,
        "1 L": 599,
        "5 L": 2199
      },
      "discountBySize": {
        "250 ml": 34.93,
        "500 ml": 34.38,
        "1 L": 33.39,
        "5 L": 31.83
      },
      "spec": {
        "id": "room-freshener-nonalcohol",
        "name": "Room Freshener – Non-Alcoholic Regular",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Non-alcoholic room freshener for indoor spaces. Formulation and fragrance are confirmed with your quotation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/room-freshener-nonalcohol.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 229,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Ready to order",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-room-freshener-nonalcohol-250ml.webp",
        "500 ml": "assets/pack-room-freshener-nonalcohol-500ml.webp",
        "1 L": "assets/pack-room-freshener-nonalcohol-1l.webp",
        "5 L": "assets/pack-room-freshener-nonalcohol-5l.webp"
      },
      "priceBySize": {
        "250 ml": 149,
        "500 ml": 229,
        "1 L": 399,
        "5 L": 1529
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
      "status": "Ready to order",
      "price": 279,
      "image": "assets/pack-premium-freshener-nonalcohol-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 249,
        "500 ml": 399,
        "1 L": 799,
        "5 L": 2799
      },
      "discountBySize": {
        "250 ml": 32.13,
        "500 ml": 30.08,
        "1 L": 37.55,
        "5 L": 32.15
      },
      "spec": {
        "id": "premium-freshener-nonalcohol",
        "name": "Room Freshener – Non-Alcoholic Premium",
        "category": "Home & surfaces",
        "status": "Ready to order",
        "description": "Premium non-alcoholic room freshener. Formulation and fragrance are confirmed with your quotation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/premium-freshener-nonalcohol.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 279,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Ready to order",
        "note": "Final specification, pack and suitability are confirmed in your quotation before supply.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-premium-freshener-nonalcohol-250ml.webp",
        "500 ml": "assets/pack-premium-freshener-nonalcohol-500ml.webp",
        "1 L": "assets/pack-premium-freshener-nonalcohol-1l.webp",
        "5 L": "assets/pack-premium-freshener-nonalcohol-5l.webp"
      },
      "priceBySize": {
        "250 ml": 169,
        "500 ml": 279,
        "1 L": 499,
        "5 L": 1899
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-bodywash-premium-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 279,
        "5 L": 1199
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 35.84,
        "5 L": 33.36
      },
      "spec": {
        "id": "bodywash-premium",
        "name": "High-Grade Shower Gel",
        "category": "Personal care",
        "status": "Ready to order",
        "description": "High-Grade Shower Gel available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/bodywash-premium.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Ready to order",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-bodywash-premium-250ml.webp",
        "500 ml": "assets/pack-bodywash-premium-500ml.webp",
        "1 L": "assets/pack-bodywash-premium-1l.webp",
        "5 L": "assets/pack-bodywash-premium-5l.webp"
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 179,
        "5 L": 799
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
      "status": "Ready to order",
      "price": 119,
      "image": "assets/pack-shampoo-premium-500ml.webp",
      "development": "Special quotations are available for bulk / institutional quantities.",
      "mrpBySize": {
        "250 ml": 119,
        "500 ml": 179,
        "1 L": 279,
        "5 L": 1199
      },
      "discountBySize": {
        "250 ml": 33.61,
        "500 ml": 33.52,
        "1 L": 35.84,
        "5 L": 33.36
      },
      "spec": {
        "id": "shampoo-premium",
        "name": "High-Grade Shampoo",
        "category": "Personal care",
        "status": "Ready to order",
        "description": "High-Grade Shampoo available on quotation. Supply is subject to applicable licensing and final specification confirmation.",
        "planned_sizes": [],
        "planned_pack_format": "To be confirmed",
        "asset": "assets/shampoo-premium.webp",
        "asset_note": "Pack images are illustrative; final pack and label are confirmed with your quotation.",
        "price": 119,
        "availability": "Subject to actual supplier availability, validated finished-product specifications and applicable compliance.",
        "spec_confirmation": [
          "Grade, intended use and compatibility",
          "Final packaging, instructions and precautions",
          "Batch quality and applicable compliance",
          "Price, MOQ, delivery and availability"
        ]
      },
      "supplierMatch": {
        "status": "Ready to order",
        "note": "Supply is subject to applicable licensing and final specification confirmation.",
        "quoteOnly": true
      },
      "backendSizes": [],
      "packImages": {
        "250 ml": "assets/pack-shampoo-premium-250ml.webp",
        "500 ml": "assets/pack-shampoo-premium-500ml.webp",
        "1 L": "assets/pack-shampoo-premium-1l.webp",
        "5 L": "assets/pack-shampoo-premium-5l.webp"
      },
      "priceBySize": {
        "250 ml": 79,
        "500 ml": 119,
        "1 L": 179,
        "5 L": 799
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
