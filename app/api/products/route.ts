import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { asStringArray } from '@/lib/prisma/json';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const query = searchParams.get('q')?.toLowerCase();
    const sort = searchParams.get('sort') || 'featured';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const minRating = searchParams.get('minRating');
    const availability = searchParams.get('available');
    const brand = searchParams.get('brand')?.toLowerCase();
    const featured = searchParams.get('featured');

    const where: any = {};

    if (category && category !== 'all') {
      where.category = { slug: category };
    }

    if (query) {
      where.OR = [
        { name: { contains: query } },
        { description: { contains: query } },
      ];
    }

    if (minRating) {
      where.rating = { gte: Number(minRating) };
    }

    let orderBy: Record<string, unknown> = {};
    if (sort === 'price-asc') orderBy = { variants: { _count: 'asc' } }; // placeholder, we'll sort after
    if (sort === 'price-desc') orderBy = { variants: { _count: 'desc' } };
    if (sort === 'rating') orderBy = { rating: 'desc' };
    if (sort === 'featured') orderBy = { createdAt: 'desc' };

    // Price and availability filters operate on variants
    const variantWhere: any = {};
    if (minPrice) variantWhere.price = { gte: Math.round(Number(minPrice) * 100) };
    if (maxPrice) variantWhere.price = { ...(variantWhere.price ?? {}), lte: Math.round(Number(maxPrice) * 100) };
    if (availability === '1') variantWhere.stock = { gt: 0 };

    // Brand filter: best-effort match against name/description
    if (brand) {
      where.AND = where.AND ?? [];
      where.AND.push({ OR: [{ name: { contains: brand } }, { description: { contains: brand } }] });
    }

    if (featured === '1') {
      where.isFeatured = true;
    }

    // Parse dynamic variant attribute filters (e.g., attr.size=M)
    const variantAttrFilters: any[] = [];
    for (const [k, v] of Array.from(searchParams.entries())) {
      if (k.startsWith('attr.')) {
        const attr = k.slice(5);
        if (attr && v) {
          variantAttrFilters.push({ path: [attr], equals: v });
        }
      }
    }

    let variantSome: any = Object.keys(variantWhere).length ? { some: variantWhere } : undefined;
    // combine variant attribute filters
    if (variantAttrFilters.length) {
      if (!variantSome) {
        // build AND for attributes
        variantSome = { some: {} };
      }
      // Ensure all attribute filters are satisfied
      variantSome.AND = variantAttrFilters.map((f) => ({ options: { path: f.path, equals: f.equals } }));
    }

    const products = await prisma.product.findMany({
      where: {
        ...where,
        ...(variantSome ? { variants: variantSome } : {}),
      },
      include: {
        category: true,
        variants: true,
      },
      orderBy: Object.keys(orderBy).length ? orderBy : { createdAt: 'desc' },
    });

    const formatted = products.map((product) => {
      const images = asStringArray(product.images);
      return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      description: product.description,
      images,
      price: product.variants.length > 0 ? Math.min(...product.variants.map((v) => v.price)) / 100 : 0,
      compareAtPrice: undefined,
      discount: undefined,
      category: product.category.name,
      categoryId: product.category.slug,
      rating: product.rating ? Number(product.rating) : 0,
      reviewCount: product.reviewCount,
      stock: product.variants.reduce((sum, v) => sum + v.stock, 0),
      badges: [
        ...(product.isNew ? ['new'] : []),
        ...(product.isBestSeller ? ['exclusive'] : []),
        ...(product.isFeatured ? ['sale'] : []),
      ],
      isFeatured: product.isFeatured,
      isNew: product.isNew,
      isBestSeller: product.isBestSeller,
      variants: product.variants.map((v) => ({
        id: v.id,
        name: v.name,
        options: v.options as Record<string, string>,
        stock: v.stock,
        price: v.price / 100,
        image: v.image || images[0] || '',
      })),
      specifications: product.specifications as Record<string, string> | undefined,
    };
    });

    if (sort === 'price-asc') {
      formatted.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      formatted.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      formatted.sort((a, b) => b.rating - a.rating);
    }

    return NextResponse.json({ products: formatted });
  } catch (error) {
    console.error('Products fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}