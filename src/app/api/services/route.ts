import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, categoryId, price, deliveryTime, revisions, features, userId } = body;

    if (!title || !description || !price || !userId) {
      return NextResponse.json({ success: false, error: "Campos obrigatórios não preenchidos" }, { status: 400 });
    }

    const service = await prisma.service.create({
      data: {
        title,
        description,
        categoryId: categoryId || null,
        price: parseFloat(price),
        deliveryTime: parseInt(deliveryTime) || 7,
        revisions: parseInt(revisions) || 1,
        features: JSON.stringify(features || []),
        userId,
        ownerId: userId,
      },
    });

    return NextResponse.json({ success: true, data: service }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("categoryId");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const rating = searchParams.get("rating");
    const sort = searchParams.get("sort") || "newest";

    const where: Record<string, unknown> = { isActive: true };
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) (where.price as Record<string, number>).gte = parseFloat(minPrice);
      if (maxPrice) (where.price as Record<string, number>).lte = parseFloat(maxPrice);
    }
    if (rating) where.rating = { gte: parseFloat(rating) };

    const orderBy: Record<string, string> = {};
    switch (sort) {
      case "price_low": orderBy.price = "asc"; break;
      case "price_high": orderBy.price = "desc"; break;
      case "rating": orderBy.rating = "desc"; break;
      case "popular": orderBy.totalOrders = "desc"; break;
      default: orderBy.createdAt = "desc";
    }

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        include: {
          user: { select: { id: true, name: true, avatar: true, rating: true } },
          category: { select: { id: true, name: true, slug: true } },
          packages: true,
          _count: { select: { orders: true } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
      }),
      prisma.service.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: services,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
