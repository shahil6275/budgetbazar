import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';
import { getCurrentUser } from '@/lib/auth/helpers';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
        address: true,
        shippingRule: true,
      },
    });

    const formatted = orders.map((order) => ({
      id: order.id,
      status: order.status,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      subtotal: order.subtotal,
      taxAmount: order.taxAmount,
      shippingAmount: order.shippingAmount,
      totalAmount: order.totalAmount,
      currency: order.currency,
      customerNote: order.customerNote,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      address: {
        fullName: order.address.fullName,
        line1: order.address.line1,
        line2: order.address.line2,
        city: order.address.city,
        state: order.address.state,
        postalCode: order.address.postalCode,
        country: order.address.country,
      },
      shippingRule: order.shippingRule ? { name: order.shippingRule.name } : null,
      items: order.items.map((item) => ({
        id: item.id,
        productName: item.productName,
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice,
      })),
    }));

    return NextResponse.json({ orders: formatted });
  } catch (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request.headers.get('authorization'), request.headers.get('cookie'));
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { addressId, items, customerNote, shippingRuleId, paymentMethod } = body;

    if (!addressId || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Address and cart items are required' }, { status: 400 });
    }

    // Only Cash on Delivery is supported
    if (paymentMethod && paymentMethod !== 'COD') {
      return NextResponse.json({ error: 'Only Cash on Delivery is available' }, { status: 400 });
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
    const orderItemsData: { variantId: string; productName: string; variantLabel: string; quantity: number; unitPrice: number; totalPrice: number }[] = [];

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
      orderItemsData.push({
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
    if (shippingRuleId) {
      shippingRule = await prisma.shippingRule.findFirst({ where: { id: shippingRuleId, isActive: true } });
    }
    if (!shippingRule && subtotal > 0) {
      shippingRule = await prisma.shippingRule.findFirst({
        where: { isActive: true, minOrderValue: { lte: subtotal }, maxOrderValue: { gte: subtotal } },
        orderBy: { charge: 'asc' },
      });
    }

    const shippingAmount = shippingRule?.charge || 0;
    const totalAmount = subtotal + taxAmount + shippingAmount;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId: user.id,
          addressId,
          shippingRuleId: shippingRule?.id,
          status: 'PENDING',
          paymentMethod: 'COD',
          paymentStatus: 'PENDING',
          subtotal,
          taxAmount,
          shippingAmount,
          totalAmount,
          currency: 'INR',
          customerNote: customerNote || null,
        },
        include: { items: true },
      });

      await tx.orderItem.createMany({
        data: orderItemsData.map((item) => ({
          ...item,
          orderId: created.id,
        })),
      });

      for (const item of orderItemsData) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      const cartItems = await tx.cartItem.findMany({
        where: { userId: user.id, variantId: { in: variantIds } },
      });
      for (const cartItem of cartItems) {
        await tx.cartItem.delete({ where: { id: cartItem.id } });
      }

      return created;
    });

    const fullOrder = await prisma.order.findUnique({
      where: { id: order.id },
      include: {
        items: true,
        address: true,
        shippingRule: true,
      },
    });

    const formatted = {
      id: fullOrder!.id,
      status: fullOrder!.status,
      paymentMethod: fullOrder!.paymentMethod,
      paymentStatus: fullOrder!.paymentStatus,
      subtotal: fullOrder!.subtotal,
      taxAmount: fullOrder!.taxAmount,
      shippingAmount: fullOrder!.shippingAmount,
      totalAmount: fullOrder!.totalAmount,
      currency: fullOrder!.currency,
      customerNote: fullOrder!.customerNote,
      createdAt: fullOrder!.createdAt.toISOString(),
      updatedAt: fullOrder!.updatedAt.toISOString(),
      address: {
        fullName: fullOrder!.address.fullName,
        line1: fullOrder!.address.line1,
        line2: fullOrder!.address.line2,
        city: fullOrder!.address.city,
        state: fullOrder!.address.state,
        postalCode: fullOrder!.address.postalCode,
        country: fullOrder!.address.country,
      },
      shippingRule: fullOrder!.shippingRule ? { name: fullOrder!.shippingRule.name } : null,
      items: fullOrder!.items.map((item) => ({
        id: item.id,
        productName: item.productName,
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice,
      })),
    };

    return NextResponse.json({ order: formatted }, { status: 201 });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}