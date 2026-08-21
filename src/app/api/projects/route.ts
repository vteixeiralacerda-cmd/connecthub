import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, categoryId, budget, minBudget, maxBudget, deadline, skills, workMode, location, clientId } = body;

    if (!title || !description || !clientId) {
      return NextResponse.json({ success: false, error: "Campos obrigatórios não preenchidos" }, { status: 400 });
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        categoryId: categoryId || null,
        budget: budget ? parseFloat(budget) : null,
        minBudget: minBudget ? parseFloat(minBudget) : null,
        maxBudget: maxBudget ? parseFloat(maxBudget) : null,
        deadline: deadline ? new Date(deadline) : null,
        skills: JSON.stringify(skills || []),
        workMode: workMode || null,
        location: location || null,
        clientId,
      },
    });

    return NextResponse.json({ success: true, data: project }, { status: 201 });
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
    const status = searchParams.get("status");
    const sort = searchParams.get("sort") || "newest";

    const where: Record<string, unknown> = { isPublic: true };
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }
    if (status) where.status = status;

    const orderBy: Record<string, string> = {};
    switch (sort) {
      case "budget_high": orderBy.budget = "desc"; break;
      case "deadline": orderBy.deadline = "asc"; break;
      default: orderBy.createdAt = "desc";
    }

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: {
          client: { select: { id: true, name: true, avatar: true, rating: true } },
          _count: { select: { proposals: true, milestones: true } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
      }),
      prisma.project.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: projects,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
