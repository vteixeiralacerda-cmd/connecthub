import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, type, conversationId, senderId } = body;

    if (!content || !conversationId || !senderId) {
      return NextResponse.json({ success: false, error: "Campos obrigatórios não preenchidos" }, { status: 400 });
    }

    const message = await prisma.message.create({
      data: {
        content,
        type: type || "TEXT",
        conversationId,
        senderId,
      },
      include: { sender: { select: { id: true, name: true, avatar: true } } },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    return NextResponse.json({ success: true, data: message }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get("conversationId");
    const userId = searchParams.get("userId");

    if (conversationId) {
      const messages = await prisma.message.findMany({
        where: { conversationId },
        include: { sender: { select: { id: true, name: true, avatar: true } } },
        orderBy: { createdAt: "asc" },
        take: 100,
      });
      return NextResponse.json({ success: true, data: messages });
    }

    if (userId) {
      const conversations = await prisma.conversation.findMany({
        where: { participants: { some: { userId } } },
        include: {
          participants: { include: { user: { select: { id: true, name: true, avatar: true, isOnline: true } } } },
          messages: { orderBy: { createdAt: "desc" }, take: 1 },
        },
        orderBy: { updatedAt: "desc" },
      });
      return NextResponse.json({ success: true, data: conversations });
    }

    return NextResponse.json({ success: false, error: "Parâmetros obrigatórios não fornecidos" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
