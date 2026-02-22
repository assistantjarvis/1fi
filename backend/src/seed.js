require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const generateEmiPlans = (price) => {
  const plans = [
    { tenureMonths: 3, interestRate: 0, cashback: 7500, isCashbackApplicable: true, label: '0% EMI' },
    { tenureMonths: 6, interestRate: 0, cashback: 7500, isCashbackApplicable: true, label: '0% EMI' },
    { tenureMonths: 12, interestRate: 0, cashback: 7500, isCashbackApplicable: true, label: '0% EMI' },
    { tenureMonths: 24, interestRate: 0, cashback: 7500, isCashbackApplicable: true, label: '0% EMI' },
    { tenureMonths: 36, interestRate: 10.5, cashback: 7500, isCashbackApplicable: true, label: '10.5% EMI' },
    { tenureMonths: 48, interestRate: 10.5, cashback: 7500, isCashbackApplicable: true, label: '10.5% EMI' },
    { tenureMonths: 60, interestRate: 10.5, cashback: 7500, isCashbackApplicable: true, label: '10.5% EMI' }
  ];

  return plans.map((plan) => {
    let monthlyAmount;
    if (plan.interestRate === 0) {
      monthlyAmount = Math.round(price / plan.tenureMonths);
    } else {
      const monthlyRate = plan.interestRate / 100 / 12;
      monthlyAmount = Math.round(
        (price * monthlyRate * Math.pow(1 + monthlyRate, plan.tenureMonths)) /
          (Math.pow(1 + monthlyRate, plan.tenureMonths) - 1)
      );
    }
    return { ...plan, monthlyAmount };
  });
};

const products = [
  {
    name: 'Apple iPhone 17 Pro',
    slug: 'apple-iphone-17-pro',
    brand: 'Apple',
    category: 'Smart Phones',
    description:
      'Experience the future with iPhone 17 Pro. Featuring the all-new A19 Pro chip, titanium design, and an advanced Pro camera system with 5x optical zoom.',
    colorOptions: ['Silver', 'Black Titanium', 'Desert Titanium'],
    storageOptions: ['256 GB', '512 GB', '1 TB'],
    seller: 'Balaji Infocom',
    shippingInfo: 'Dispatch in less than 48 hours and delivery in 3-7 working days after dispatch',
    variants: [
      {
        name: 'iPhone 17 Pro Silver 256GB',
        storage: '256 GB',
        color: 'Silver',
        finish: 'Titanium',
        mrp: 134900,
        price: 127400,
        images: [
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
          'https://images.unsplash.com/photo-1695048064329-ee9cda58551a?w=600&q=80',
          'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(127400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Black Titanium 256GB',
        storage: '256 GB',
        color: 'Black Titanium',
        finish: 'Titanium',
        mrp: 134900,
        price: 127400,
        images: [
          'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600&q=80',
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(127400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Desert Titanium 256GB',
        storage: '256 GB',
        color: 'Desert Titanium',
        finish: 'Titanium',
        mrp: 134900,
        price: 127400,
        images: [
          'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80',
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(127400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Silver 512GB',
        storage: '512 GB',
        color: 'Silver',
        finish: 'Titanium',
        mrp: 149900,
        price: 142400,
        images: [
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
          'https://images.unsplash.com/photo-1695048064329-ee9cda58551a?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(142400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Black Titanium 512GB',
        storage: '512 GB',
        color: 'Black Titanium',
        finish: 'Titanium',
        mrp: 149900,
        price: 142400,
        images: [
          'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600&q=80',
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(142400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Desert Titanium 512GB',
        storage: '512 GB',
        color: 'Desert Titanium',
        finish: 'Titanium',
        mrp: 149900,
        price: 142400,
        images: [
          'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(142400),
        inStock: true
      },
      {
        name: 'iPhone 17 Pro Silver 1TB',
        storage: '1 TB',
        color: 'Silver',
        finish: 'Titanium',
        mrp: 169900,
        price: 162400,
        images: [
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(162400),
        inStock: true
      }
    ]
  },
  {
    name: 'Samsung Galaxy S25 Ultra',
    slug: 'samsung-galaxy-s25-ultra',
    brand: 'Samsung',
    category: 'Smart Phones',
    description:
      'Meet Galaxy S25 Ultra — engineered for peak performance with Snapdragon 8 Elite, built-in S Pen, and the most advanced Galaxy AI experience yet.',
    colorOptions: ['Titanium Gray', 'Titanium Black', 'Titanium Blue'],
    storageOptions: ['256 GB', '512 GB', '1 TB'],
    seller: 'Samsung Official Store',
    shippingInfo: 'Dispatch in less than 48 hours and delivery in 3-7 working days after dispatch',
    variants: [
      {
        name: 'Galaxy S25 Ultra Titanium Gray 256GB',
        storage: '256 GB',
        color: 'Titanium Gray',
        finish: 'Titanium',
        mrp: 129999,
        price: 119999,
        images: [
          'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
          'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(119999),
        inStock: true
      },
      {
        name: 'Galaxy S25 Ultra Titanium Black 256GB',
        storage: '256 GB',
        color: 'Titanium Black',
        finish: 'Titanium',
        mrp: 129999,
        price: 119999,
        images: [
          'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&q=80',
          'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(119999),
        inStock: true
      },
      {
        name: 'Galaxy S25 Ultra Titanium Blue 256GB',
        storage: '256 GB',
        color: 'Titanium Blue',
        finish: 'Titanium',
        mrp: 129999,
        price: 119999,
        images: [
          'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(119999),
        inStock: true
      },
      {
        name: 'Galaxy S25 Ultra Titanium Gray 512GB',
        storage: '512 GB',
        color: 'Titanium Gray',
        finish: 'Titanium',
        mrp: 149999,
        price: 139999,
        images: [
          'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(139999),
        inStock: true
      },
      {
        name: 'Galaxy S25 Ultra Titanium Black 512GB',
        storage: '512 GB',
        color: 'Titanium Black',
        finish: 'Titanium',
        mrp: 149999,
        price: 139999,
        images: [
          'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(139999),
        inStock: true
      },
      {
        name: 'Galaxy S25 Ultra Titanium Blue 1TB',
        storage: '1 TB',
        color: 'Titanium Blue',
        finish: 'Titanium',
        mrp: 179999,
        price: 169999,
        images: [
          'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(169999),
        inStock: true
      }
    ]
  },
  {
    name: 'OnePlus 13',
    slug: 'oneplus-13',
    brand: 'OnePlus',
    category: 'Smart Phones',
    description:
      'OnePlus 13 — Powered by Snapdragon 8 Elite, featuring Hasselblad-tuned cameras, 100W SUPERVOOC charging, and a stunning 6.82" OLED display.',
    colorOptions: ['Midnight Ocean', 'Arctic Dawn', 'Obsidian Midnight'],
    storageOptions: ['256 GB', '512 GB'],
    seller: 'OnePlus Official Store',
    shippingInfo: 'Dispatch in less than 48 hours and delivery in 3-7 working days after dispatch',
    variants: [
      {
        name: 'OnePlus 13 Midnight Ocean 256GB',
        storage: '256 GB',
        color: 'Midnight Ocean',
        finish: 'Matte',
        mrp: 69999,
        price: 64999,
        images: [
          'https://images.unsplash.com/photo-1647338994261-15def47aeab4?w=600&q=80',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(64999),
        inStock: true
      },
      {
        name: 'OnePlus 13 Arctic Dawn 256GB',
        storage: '256 GB',
        color: 'Arctic Dawn',
        finish: 'Matte',
        mrp: 69999,
        price: 64999,
        images: [
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
          'https://images.unsplash.com/photo-1647338994261-15def47aeab4?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(64999),
        inStock: true
      },
      {
        name: 'OnePlus 13 Obsidian Midnight 256GB',
        storage: '256 GB',
        color: 'Obsidian Midnight',
        finish: 'Matte',
        mrp: 69999,
        price: 64999,
        images: [
          'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(64999),
        inStock: true
      },
      {
        name: 'OnePlus 13 Midnight Ocean 512GB',
        storage: '512 GB',
        color: 'Midnight Ocean',
        finish: 'Matte',
        mrp: 79999,
        price: 74999,
        images: [
          'https://images.unsplash.com/photo-1647338994261-15def47aeab4?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(74999),
        inStock: true
      },
      {
        name: 'OnePlus 13 Arctic Dawn 512GB',
        storage: '512 GB',
        color: 'Arctic Dawn',
        finish: 'Matte',
        mrp: 79999,
        price: 74999,
        images: [
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(74999),
        inStock: true
      },
      {
        name: 'OnePlus 13 Obsidian Midnight 512GB',
        storage: '512 GB',
        color: 'Obsidian Midnight',
        finish: 'Matte',
        mrp: 79999,
        price: 74999,
        images: [
          'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&q=80'
        ],
        emiPlans: generateEmiPlans(74999),
        inStock: true
      }
    ]
  }
];

const seedDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB for seeding...');

  await Product.deleteMany({});
  console.log('Cleared existing products');

  const inserted = await Product.insertMany(products);
  console.log(`Seeded ${inserted.length} products successfully`);

  console.log('\nProducts seeded:');
  inserted.forEach((p) => console.log(` - ${p.name} (slug: ${p.slug}) | ${p.variants.length} variants`));

  await mongoose.disconnect();
  console.log('\nDatabase seeding complete!');
};

seedDB().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
