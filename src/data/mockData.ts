import { Product, User, Order, ProductReview } from '../types';

export const INITIAL_FARMERS: User[] = [
  {
    id: 'farmer_ramesh',
    name: 'Ramesh Patel',
    email: 'ramesh.farm@kisandirect.org',
    phone: '+91 98234 11200',
    role: 'farmer',
    avatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    location: 'Nashik Valley, Maharashtra',
    farmDetails: {
      farmName: 'Green Valley Organic Farm',
      story: '3rd generation organic vegetable farm practicing zero-chemical vermicomposting and drip irrigation. We harvest at 5:00 AM daily for optimum crispness.',
      location: 'Nashik Valley, Maharashtra',
      state: 'Maharashtra',
      acres: 14,
      certNumber: 'NPOP/NAB/0019',
      isCertifiedOrganic: true,
      rating: 4.9,
      totalSalesKg: 8450,
      reviewsCount: 142,
      avatarUrl: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
      phone: '+91 98234 11200'
    }
  },
  {
    id: 'farmer_sunita',
    name: 'Sunita Verma',
    email: 'sunita.orchards@kisandirect.org',
    phone: '+91 94220 55431',
    role: 'farmer',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    location: 'Ratnagiri Coastal Belt, Maharashtra',
    farmDetails: {
      farmName: 'Sunrise Alphonso & Berry Orchards',
      story: 'Family orchard known for natural tree-ripened GI-tagged Alphonso mangoes, papayas, and native berries. Absolutely no carbide ripening used.',
      location: 'Ratnagiri Coastal Belt, Maharashtra',
      state: 'Maharashtra',
      acres: 22,
      certNumber: 'GI-AGRI-2018/042',
      isCertifiedOrganic: true,
      rating: 4.95,
      totalSalesKg: 12300,
      reviewsCount: 218,
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=1200&q=80',
      phone: '+91 94220 55431'
    }
  },
  {
    id: 'farmer_gurpreet',
    name: 'Gurpreet Singh',
    email: 'gurpreet.grains@kisandirect.org',
    phone: '+91 98140 77890',
    role: 'farmer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    location: 'Ludhiana Countryside, Punjab',
    farmDetails: {
      farmName: 'Golden Grain Heritage Acres',
      story: 'Cultivating heritage Sharbati wheat, direct cold-pressed mustard oil, and desi chickpeas using sustainable solar-powered soil rejuvenation.',
      location: 'Ludhiana Countryside, Punjab',
      state: 'Punjab',
      acres: 35,
      isCertifiedOrganic: true,
      rating: 4.85,
      totalSalesKg: 19800,
      reviewsCount: 96,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      phone: '+91 98140 77890'
    }
  },
  {
    id: 'farmer_priya',
    name: 'Priya Sundaram',
    email: 'priya.honey@kisandirect.org',
    phone: '+91 97401 22899',
    role: 'farmer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    location: 'Wayanad Foothills, Kerala',
    farmDetails: {
      farmName: 'Nilgiri Bee & Spice Collective',
      story: 'Raw wild forest honey, organic Malabar black pepper, green cardamom, and turmeric harvested alongside indigenous forest tribes.',
      location: 'Wayanad Foothills, Kerala',
      state: 'Kerala',
      acres: 10,
      isCertifiedOrganic: true,
      rating: 4.98,
      totalSalesKg: 4200,
      reviewsCount: 310,
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
      phone: '+91 97401 22899'
    }
  }
];

export const INITIAL_CUSTOMERS: User[] = [
  {
    id: 'cust_rahul',
    name: 'Rahul Mehta',
    email: 'rahul.mehta@gmail.com',
    phone: '+91 98200 44551',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    location: 'Bandra West, Mumbai'
  },
  {
    id: 'cust_ananya',
    name: 'Ananya Sharma',
    email: 'ananya.s@outlook.com',
    phone: '+91 98110 33221',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    location: 'Koramangala, Bengaluru'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    farmerId: 'farmer_ramesh',
    farmerName: 'Ramesh Patel',
    farmName: 'Green Valley Organic Farm',
    location: 'Nashik Valley (18 km away)',
    distanceKm: 18,
    title: 'Vine-Ripened Desi Country Tomatoes',
    category: 'vegetables',
    description: 'Juicy, naturally ripened desi tomatoes bursting with rich natural sweetness and aroma. Picked at sunrise today. No chemicals, 100% natural manure.',
    pricePerUnit: 38,
    unit: 'kg',
    marketMiddlemanPrice: 65,
    middlemanFarmerPayout: 18,
    stockQuantity: 180,
    availableQuantity: 145,
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Today, 5:30 AM',
    isOrganic: true,
    organicCertNumber: 'NPOP/NAB/0019',
    tags: ['Fresh Morning Harvest', 'Zero Pesticide', 'Desi Variety'],
    rating: 4.9,
    reviewsCount: 38,
    shelfLifeDays: 7,
    grade: 'Grade A+',
    createdAt: '2026-08-19T05:30:00Z'
  },
  {
    id: 'prod_2',
    farmerId: 'farmer_sunita',
    farmerName: 'Sunita Verma',
    farmName: 'Sunrise Alphonso & Berry Orchards',
    location: 'Ratnagiri (Direct Dispatch)',
    distanceKm: 42,
    title: 'GI-Tagged Ratnagiri Alphonso Mangoes (Dozen)',
    category: 'fruits',
    description: 'Authentic Devgad-Ratnagiri Alphonso mangos. Naturally straw-ripened on trees, saffron-golden pulp with intoxicating tropical fragrance.',
    pricePerUnit: 480,
    unit: 'dozen',
    marketMiddlemanPrice: 950,
    middlemanFarmerPayout: 250,
    stockQuantity: 80,
    availableQuantity: 34,
    images: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Yesterday, Evening Batch',
    isOrganic: true,
    organicCertNumber: 'GI-AGRI-2018/042',
    tags: ['GI Tagged', 'Tree Ripened', 'No Carbide'],
    rating: 5.0,
    reviewsCount: 92,
    shelfLifeDays: 9,
    grade: 'Export Quality',
    createdAt: '2026-08-18T18:00:00Z'
  },
  {
    id: 'prod_3',
    farmerId: 'farmer_ramesh',
    farmerName: 'Ramesh Patel',
    farmName: 'Green Valley Organic Farm',
    location: 'Nashik Valley (18 km away)',
    distanceKm: 18,
    title: 'Tender Baby Spinach (Palak) Fresh Harvest',
    category: 'vegetables',
    description: 'Crisp dark emerald spinach leaves, washed with spring water. High iron content and vibrant taste, picked 4 hours ago.',
    pricePerUnit: 25,
    unit: 'bunch',
    marketMiddlemanPrice: 45,
    middlemanFarmerPayout: 10,
    stockQuantity: 120,
    availableQuantity: 90,
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Today, 6:00 AM',
    isOrganic: true,
    tags: ['Crisp & Fresh', 'Hydroponic & Soil Mix', 'High Iron'],
    rating: 4.85,
    reviewsCount: 24,
    shelfLifeDays: 4,
    grade: 'Grade A+',
    createdAt: '2026-08-19T06:00:00Z'
  },
  {
    id: 'prod_4',
    farmerId: 'farmer_gurpreet',
    farmerName: 'Gurpreet Singh',
    farmName: 'Golden Grain Heritage Acres',
    location: 'Ludhiana (Fast Interstate Cold-Chain)',
    distanceKm: 120,
    title: 'Stone-Ground Heritage Sharbati Wheat Flour (Atta)',
    category: 'grains',
    description: 'Unbleached, high-fiber heritage grain slow stone ground at low temperatures to preserve germ nutrients. Makes super soft rotis.',
    pricePerUnit: 62,
    unit: 'kg',
    marketMiddlemanPrice: 95,
    middlemanFarmerPayout: 32,
    stockQuantity: 500,
    availableQuantity: 420,
    images: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Fresh Milled This Week',
    isOrganic: true,
    tags: ['Heritage Grain', 'Stone Ground', 'Zero Additives'],
    rating: 4.9,
    reviewsCount: 45,
    shelfLifeDays: 90,
    grade: 'Export Quality',
    createdAt: '2026-08-15T10:00:00Z'
  },
  {
    id: 'prod_5',
    farmerId: 'farmer_priya',
    farmerName: 'Priya Sundaram',
    farmName: 'Nilgiri Bee & Spice Collective',
    location: 'Wayanad Foothills (Direct Courier)',
    distanceKm: 85,
    title: 'Raw Unprocessed Wild Forest Honey (500g Jar)',
    category: 'honey_organics',
    description: 'Single-origin unfiltered nectar collected by Apis Dorsata wild bees from medicinal forest blossoms. Rich in pollen and enzymes.',
    pricePerUnit: 340,
    unit: 'pack',
    marketMiddlemanPrice: 580,
    middlemanFarmerPayout: 160,
    stockQuantity: 65,
    availableQuantity: 48,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Seasonal Harvest July 2026',
    isOrganic: true,
    tags: ['Raw & Unpasteurized', 'Wild Flora', 'Zero Sugar Syrup'],
    rating: 5.0,
    reviewsCount: 88,
    shelfLifeDays: 365,
    grade: 'Export Quality',
    createdAt: '2026-08-10T14:00:00Z'
  },
  {
    id: 'prod_6',
    farmerId: 'farmer_ramesh',
    farmerName: 'Ramesh Patel',
    farmName: 'Green Valley Organic Farm',
    location: 'Nashik Valley (18 km away)',
    distanceKm: 18,
    title: 'Crisp English Cucumbers (Kheera)',
    category: 'vegetables',
    description: 'Crispy, sweet, thin-skinned cucumbers ideal for salads and detox juices. Zero bitter taste.',
    pricePerUnit: 32,
    unit: 'kg',
    marketMiddlemanPrice: 55,
    middlemanFarmerPayout: 15,
    stockQuantity: 150,
    availableQuantity: 110,
    images: [
      'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Today, 6:15 AM',
    isOrganic: true,
    tags: ['Crispy Salads', 'Hydrating', 'Pesticide Free'],
    rating: 4.8,
    reviewsCount: 19,
    shelfLifeDays: 6,
    grade: 'Grade A',
    createdAt: '2026-08-19T06:15:00Z'
  },
  {
    id: 'prod_7',
    farmerId: 'farmer_priya',
    farmerName: 'Priya Sundaram',
    farmName: 'Nilgiri Bee & Spice Collective',
    location: 'Wayanad Foothills (Direct Courier)',
    distanceKm: 85,
    title: 'Sun-Dried Malabar Black Tellicherry Peppercorns (250g)',
    category: 'herbs',
    description: 'Large bold peppercorns shade-dried and sun-cured. Intense aromatic heat with citrus notes.',
    pricePerUnit: 210,
    unit: 'pack',
    marketMiddlemanPrice: 380,
    middlemanFarmerPayout: 110,
    stockQuantity: 100,
    availableQuantity: 84,
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Fresh Sun-Cured Batch',
    isOrganic: true,
    tags: ['Tellicherry Extra Bold', 'Direct Malabar', 'High Piperine'],
    rating: 4.95,
    reviewsCount: 54,
    shelfLifeDays: 365,
    grade: 'Grade A+',
    createdAt: '2026-08-12T09:00:00Z'
  },
  {
    id: 'prod_8',
    farmerId: 'farmer_gurpreet',
    farmerName: 'Gurpreet Singh',
    farmName: 'Golden Grain Heritage Acres',
    location: 'Ludhiana Countryside',
    distanceKm: 120,
    title: 'Cold-Pressed Raw Desi Mustard Oil (Kachi Ghani 1L)',
    category: 'dairy', // oil & essentials
    description: 'Extracted in wooden kohlus at low temperatures under 38°C. Pungent, golden, with authentic natural aroma.',
    pricePerUnit: 185,
    unit: 'liter',
    marketMiddlemanPrice: 270,
    middlemanFarmerPayout: 90,
    stockQuantity: 90,
    availableQuantity: 62,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    harvestDate: 'Cold-Pressed 3 days ago',
    isOrganic: true,
    tags: ['Wood Cold Pressed', 'Zero Hexane', 'Traditional Kolhu'],
    rating: 4.9,
    reviewsCount: 61,
    shelfLifeDays: 180,
    grade: 'Grade A+',
    createdAt: '2026-08-16T11:00:00Z'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-98421',
    customerId: 'cust_rahul',
    customerName: 'Rahul Mehta',
    customerPhone: '+91 98200 44551',
    deliveryAddress: 'Flat 402, Sea Green Apts, Bandra West, Mumbai 400050',
    deliveryType: 'home_delivery',
    slot: 'Tomorrow Morning (7:00 AM - 10:00 AM)',
    items: [
      {
        productId: 'prod_1',
        title: 'Vine-Ripened Desi Country Tomatoes',
        pricePerUnit: 38,
        marketMiddlemanPrice: 65,
        unit: 'kg',
        quantity: 3,
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
        farmerId: 'farmer_ramesh',
        farmerName: 'Ramesh Patel',
        farmName: 'Green Valley Organic Farm'
      },
      {
        productId: 'prod_3',
        title: 'Tender Baby Spinach (Palak) Fresh Harvest',
        pricePerUnit: 25,
        marketMiddlemanPrice: 45,
        unit: 'bunch',
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
        farmerId: 'farmer_ramesh',
        farmerName: 'Ramesh Patel',
        farmName: 'Green Valley Organic Farm'
      }
    ],
    subtotal: 164,
    deliveryFee: 30,
    totalAmount: 194,
    totalSavedVsMarket: 121, // Customer saved ₹121 compared to supermarket!
    farmerDirectEarnings: 155, // Ramesh earned ₹155 instead of Mandi payout ₹74
    status: 'harvesting_packing',
    createdAt: '2026-08-19T06:30:00Z',
    estimatedDelivery: '2026-08-20T08:30:00Z',
    paymentMethod: 'upi',
    notes: 'Please leave with security if doorbell not answered.'
  },
  {
    id: 'ORD-98418',
    customerId: 'cust_ananya',
    customerName: 'Ananya Sharma',
    customerPhone: '+91 98110 33221',
    deliveryAddress: 'House 14, 5th Main, Koramangala 4th Block, Bengaluru',
    deliveryType: 'home_delivery',
    slot: 'Same Day Evening Express (5:00 PM - 8:00 PM)',
    items: [
      {
        productId: 'prod_2',
        title: 'GI-Tagged Ratnagiri Alphonso Mangoes (Dozen)',
        pricePerUnit: 480,
        marketMiddlemanPrice: 950,
        unit: 'dozen',
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
        farmerId: 'farmer_sunita',
        farmerName: 'Sunita Verma',
        farmName: 'Sunrise Alphonso & Berry Orchards'
      }
    ],
    subtotal: 480,
    deliveryFee: 40,
    totalAmount: 520,
    totalSavedVsMarket: 470,
    farmerDirectEarnings: 456,
    status: 'out_for_delivery',
    createdAt: '2026-08-18T16:20:00Z',
    estimatedDelivery: '2026-08-19T18:00:00Z',
    paymentMethod: 'card'
  }
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev_1',
    productId: 'prod_1',
    customerId: 'cust_ananya',
    customerName: 'Ananya S.',
    rating: 5,
    comment: 'The tomatoes arrived still cool with morning dew! Super flavorful rasam made with these. Farmer Ramesh even sent a small sprig of fresh curry leaves as a gift.',
    date: '2 days ago',
    verifiedPurchase: true
  },
  {
    id: 'rev_2',
    productId: 'prod_2',
    customerId: 'cust_rahul',
    customerName: 'Rahul M.',
    rating: 5,
    comment: 'Unbelievable aroma the second we opened the wooden crate. Completely natural ripening, zero chemical taste. So happy to support Sunita ji directly!',
    date: '3 days ago',
    verifiedPurchase: true
  }
];

export const PHOTO_SAMPLE_PRESETS = [
  {
    name: 'Fresh Tomatoes',
    url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    category: 'vegetables' as const,
    defaultTitle: 'Farm Fresh Organic Red Tomatoes',
    defaultUnit: 'kg' as const,
    defaultPrice: 40,
    marketPrice: 65,
    middlemanPayout: 18
  },
  {
    name: 'Green Bell Peppers',
    url: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80',
    category: 'vegetables' as const,
    defaultTitle: 'Crisp Greenhouse Bell Peppers (Capsicum)',
    defaultUnit: 'kg' as const,
    defaultPrice: 55,
    marketPrice: 90,
    middlemanPayout: 25
  },
  {
    name: 'Fresh Carrots',
    url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80',
    category: 'vegetables' as const,
    defaultTitle: 'Sweet Red Heritage Field Carrots',
    defaultUnit: 'kg' as const,
    defaultPrice: 45,
    marketPrice: 75,
    middlemanPayout: 20
  },
  {
    name: 'Fresh Mangoes',
    url: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    category: 'fruits' as const,
    defaultTitle: 'Tree-Ripened Premium Alphonso Mangoes',
    defaultUnit: 'dozen' as const,
    defaultPrice: 480,
    marketPrice: 900,
    middlemanPayout: 240
  },
  {
    name: 'Fresh Strawberries',
    url: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
    category: 'fruits' as const,
    defaultTitle: 'Mahabaleshwar Sweet Red Strawberries (Box)',
    defaultUnit: 'pack' as const,
    defaultPrice: 120,
    marketPrice: 220,
    middlemanPayout: 50
  },
  {
    name: 'Fresh Milk / Dairy',
    url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
    category: 'dairy' as const,
    defaultTitle: 'A2 Desi Gir Cow Fresh Raw Milk',
    defaultUnit: 'liter' as const,
    defaultPrice: 75,
    marketPrice: 110,
    middlemanPayout: 38
  },
  {
    name: 'Fresh Potatoes',
    url: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    category: 'vegetables' as const,
    defaultTitle: 'Pahari Mountain Golden Potatoes',
    defaultUnit: 'kg' as const,
    defaultPrice: 30,
    marketPrice: 50,
    middlemanPayout: 14
  },
  {
    name: 'Pure Raw Honey',
    url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    category: 'honey_organics' as const,
    defaultTitle: 'Organic Raw Forest Multiflora Honey (500g)',
    defaultUnit: 'pack' as const,
    defaultPrice: 320,
    marketPrice: 550,
    middlemanPayout: 140
  }
];
