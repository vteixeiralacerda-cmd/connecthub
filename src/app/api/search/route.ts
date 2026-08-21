import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const type = searchParams.get("type") || "all";

    if (!q) {
      return NextResponse.json({ success: true, data: { users: [], services: [], projects: [], jobs: [], companies: [] } });
    }

    const searchFilter = { contains: q };

    const results: Record<string, unknown[]> = {};

    if (type === "all" || type === "users" || type === "pessoas") {
      results.users = await prisma.user.findMany({
        where: { OR: [{ name: searchFilter }, { title: searchFilter }, { bio: searchFilter }] },
        select: { id: true, name: true, avatar: true, title: true, location: true, rating: true, isVerified: true },
        take: 10,
      });
    }

    if (type === "all" || type === "services") {
      results.services = await prisma.service.findMany({
        where: { isActive: true, OR: [{ title: searchFilter }, { description: searchFilter }] },
        include: { user: { select: { id: true, name: true, avatar: true } }, category: true },
        take: 10,
      });
    }

    if (type === "all" || type === "projects") {
      results.projects = await prisma.project.findMany({
        where: { isPublic: true, OR: [{ title: searchFilter }, { description: searchFilter }] },
        include: { client: { select: { id: true, name: true, avatar: true } } },
        take: 10,
      });
    }

    if (type === "all" || type === "jobs") {
      results.jobs = await prisma.job.findMany({
        where: { isActive: true, OR: [{ title: searchFilter }, { description: searchFilter }] },
        include: { company: { select: { id: true, name: true, logo: true } } },
        take: 10,
      });
    }

    if (type === "all" || type === "companies") {
      results.companies = await prisma.company.findMany({
        where: { OR: [{ name: searchFilter }, { description: searchFilter }, { industry: searchFilter }] },
        select: { id: true, name: true, logo: true, industry: true, location: true },
        take: 10,
      });
    }

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
