import prisma from '../../lib/prisma/client';

const toPaise = (rupees: number) => Math.round(rupees * 100);

async function main() {
  const categories = [
    { name: 'New Arrivals', slug: 'new-arrivals', description: 'Fresh drops. New energy.', image: 'https://images.unsplash.com/photo-1526178613284-72b6612d7cc5?auto=format&fit=crop&w=1000&q=80' },
    { name: 'Best Sellers', slug: 'best-sellers', description: 'Loved by the community.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80' },
    { name: 'Trending', slug: 'trending', description: "What's defining the moment.", image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80' },
    { name: 'Men', slug: 'men', description: 'Refined essentials for him.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80' },
    { name: 'Women', slug: 'women', description: 'Modern pieces for her.', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80' },
    { name: 'Accessories', slug: 'accessories', description: 'The details that complete the look.', image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1000&q=80' },
  ];

  console.log('Seeding categories...');
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  const seededCategories = await prisma.category.findMany();
  const categoryMap = new Map(seededCategories.map((c) => [c.slug, c.id]));

  const products = [
    {
      name: 'Sunset Adventure Jacket',
      slug: 'sunset-adventure-jacket',
      description: 'A polished jacket designed for modern layering and everyday warmth.',
      images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('men')!,
      rating: 4.80,
      reviewCount: 128,
      isFeatured: true,
      isNew: true,
      isBestSeller: false,
      variants: [
        { name: 'Size', options: { size: 'S' }, stock: 4, price: toPaise(179), image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Size', options: { size: 'M' }, stock: 22, price: toPaise(179), image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Size', options: { size: 'L' }, stock: 10, price: toPaise(179), image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Material: 'Recycled polyester blend', Fit: 'Relaxed fit', Care: 'Machine wash cold', Origin: 'Designed in London' },
    },
    {
      name: 'Luxe Heritage Sneaker',
      slug: 'luxe-heritage-sneaker',
      description: 'A refined everyday sneaker with a premium leather finish.',
      images: ['https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('trending')!,
      rating: 4.70,
      reviewCount: 213,
      isFeatured: true,
      isNew: false,
      isBestSeller: true,
      variants: [
        { name: 'Color', options: { color: 'White' }, stock: 18, price: toPaise(129), image: 'https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Color', options: { color: 'Charcoal' }, stock: 6, price: toPaise(129), image: 'https://images.unsplash.com/photo-1519741493432-c1cf28b5007e?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Material: 'Premium leather panel', Lining: 'Breathable textile', Closure: 'Lace-up', Origin: 'Handcrafted design' },
    },
    {
      name: 'Moonlit Silk Dress',
      slug: 'moonlit-silk-dress',
      description: 'A smooth silhouette for evening events and special moments.',
      images: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('women')!,
      rating: 4.90,
      reviewCount: 96,
      isFeatured: false,
      isNew: true,
      isBestSeller: false,
      variants: [
        { name: 'Size', options: { size: 'XS' }, stock: 5, price: toPaise(199), image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Size', options: { size: 'S' }, stock: 14, price: toPaise(199), image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Size', options: { size: 'M' }, stock: 9, price: toPaise(199), image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Material: 'Silk blend', Care: 'Dry clean only', Fit: 'Slim silhouette', Origin: 'Made in Italy' },
    },
    {
      name: 'Artisan Leather Bag',
      slug: 'artisan-leather-bag',
      description: 'A handcrafted carryall for daily essentials with a premium feel.',
      images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('accessories')!,
      rating: 4.60,
      reviewCount: 48,
      isFeatured: false,
      isNew: false,
      isBestSeller: true,
      variants: [
        { name: 'Color', options: { color: 'Tan' }, stock: 9, price: toPaise(159), image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Color', options: { color: 'Black' }, stock: 3, price: toPaise(159), image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Material: 'Full-grain leather', Closure: 'Magnetic flap', Dimensions: '30cm x 21cm x 12cm', Brand: 'Budgetbazar Originals' },
    },
    {
      name: 'Graphite Utility Watch',
      slug: 'graphite-utility-watch',
      description: 'A contemporary watch with an understated design and comfortable profile.',
      images: ['https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('best-sellers')!,
      rating: 4.80,
      reviewCount: 73,
      isFeatured: false,
      isNew: false,
      isBestSeller: true,
      variants: [
        { name: 'Strap', options: { strap: 'Black' }, stock: 11, price: toPaise(249), image: 'https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Strap', options: { strap: 'Silver' }, stock: 0, price: toPaise(249), image: 'https://images.unsplash.com/photo-1518241353330-e5669f83b720?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Case: 'Stainless steel', Strap: 'Silicone', WaterResistance: '50m', Warranty: '2 years' },
    },
    {
      name: 'Ocean Breeze Scarf',
      slug: 'ocean-breeze-scarf',
      description: 'A lightweight finishing piece with a texture-rich weave.',
      images: ['https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80'],
      categoryId: categoryMap.get('accessories')!,
      rating: 4.40,
      reviewCount: 37,
      isFeatured: false,
      isNew: true,
      isBestSeller: false,
      variants: [
        { name: 'Pattern', options: { pattern: 'Stripe' }, stock: 26, price: toPaise(79), image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Pattern', options: { pattern: 'Solid' }, stock: 18, price: toPaise(79), image: 'https://images.unsplash.com/photo-1520940318394-78919a5c1a49?auto=format&fit=crop&w=1200&q=80' },
      ],
      specifications: { Material: 'Lightweight wool blend', Length: '200cm', Care: 'Hand wash only', Origin: 'Ethically sourced' },
    },
  ];

  console.log('Seeding products...');
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        images: product.images,
        categoryId: product.categoryId,
        rating: product.rating,
        reviewCount: product.reviewCount,
        isFeatured: product.isFeatured,
        isNew: product.isNew,
        isBestSeller: product.isBestSeller,
        specifications: product.specifications,
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        images: product.images,
        categoryId: product.categoryId,
        rating: product.rating,
        reviewCount: product.reviewCount,
        isFeatured: product.isFeatured,
        isNew: product.isNew,
        isBestSeller: product.isBestSeller,
        specifications: product.specifications,
        variants: {
          create: product.variants.map((v) => ({
            name: v.name,
            options: v.options,
            stock: v.stock,
            price: v.price,
            image: v.image,
          })),
        },
      },
    });
  }

  const seededProducts = await prisma.product.findMany({ include: { variants: true } });
  const productMap = new Map(seededProducts.map((p) => [p.slug, p.id]));
  const variantMap = new Map(seededProducts.flatMap((p) => p.variants.map((v) => [v.id, v])));

  console.log('Seeding tax rules...');
  await prisma.taxRule.upsert({
    where: { id: 'gst-18' },
    update: {},
    create: { id: 'gst-18', name: 'GST 18%', rate: '18.00', isActive: true },
  });

  console.log('Seeding shipping rules...');
  await prisma.shippingRule.upsert({
    where: { id: 'free-shipping' },
    update: {},
    create: { id: 'free-shipping', name: 'Free Shipping', minOrderValue: 0, maxOrderValue: toPaise(99999), charge: 0, isActive: true },
  });
  await prisma.shippingRule.upsert({
    where: { id: 'standard-shipping' },
    update: {},
    create: { id: 'standard-shipping', name: 'Standard Shipping', minOrderValue: toPaise(1000), maxOrderValue: toPaise(4999), charge: toPaise(149), isActive: true },
  });
  await prisma.shippingRule.upsert({
    where: { id: 'express-shipping' },
    update: {},
    create: { id: 'express-shipping', name: 'Express Shipping', minOrderValue: toPaise(5000), maxOrderValue: toPaise(99999), charge: toPaise(299), isActive: true },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });