import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { addressId, items } = body;

    if (!addressId || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Address and cart items are required' }, { status: 400 });
    }

    const address = await prisma.address.findFirst({
      where: { id: addressId, userId: user.id },
    });

    if (!address) {
      return NextResponse.json({ error: 'Address not found' }, { status: 404 });
    }

    const variantIds = items.map((i: { variantId: string }) => i.variantId);
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: { include: { category: true } } },
    });

    const variantMap = new Map(variants.map((v) => [v.id, v]));

    let subtotal = 0;
    const orderItems: { variantId: string; productName: string; variantLabel: string; quantity: number; unitPrice: number; totalPrice: number }[] = [];

    for (const item of items) {
      const variant = variantMap.get(item.variantId);
      if (!variant) {
        return NextResponse.json({ error: `Variant ${item.variantId} not found` }, { status: 404 });
      }

      const qty = item.quantity || 1;
      if (variant.stock < qty) {
        return NextResponse.json({ error: `Insufficient stock for ${variant.product.name}` }, { status: 409 });
      }

      const unitPrice = variant.price;
      const totalPrice = unitPrice * qty;
      subtotal += totalPrice;

      const variantLabel = `${variant.name}: ${Object.values(variant.options).join(', ')}`;
      orderItems.push({
        variantId: variant.id,
        productName: variant.product.name,
        variantLabel,
        quantity: qty,
        unitPrice,
        totalPrice,
      });
    }

    const taxRules = await prisma.taxRule.findMany({ where: { isActive: true } });
    const taxRate = taxRules.reduce((sum, rule) => sum + Number(rule.rate), 0);
    const taxAmount = Math.round(subtotal * (taxRate / 100));

    let shippingRule = null;
    if (subtotal > 0) {
      shippingRule = await prisma.shippingRule.findFirst({
        where: {
          isActive: true,
          minOrderValue: { lte: subtotal },
          maxOrderValue: { gte: subtotal },
        },
        orderBy: { charge: 'asc' },
      });
    }

    const shippingAmount = shippingRule?.charge || 0;
    const totalAmount = subtotal + taxAmount + shippingAmount;

    return NextResponse.json({
      valid: true,
      summary: {
        subtotal,
        taxRate,
        taxAmount,
        shippingAmount,
        totalAmount,
        shippingRule: shippingRule ? { id: shippingRule.id, name: shippingRule.name } : null,
        items: orderItems,
        address: {
          fullName: address.fullName,
          line1: address.line1,
          line2: address.line2,
          city: address.city,
          state: address.state,
          postalCode: address.postalCode,
          country: address.country,
        },
      },
    });
  } catch (error) {
    console.error('Checkout validation error:', error);
    return NextResponse.json({ error: 'Failed to validate checkout' }, { status: 500 });
  }
}