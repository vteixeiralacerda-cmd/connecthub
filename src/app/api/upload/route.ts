import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "Nenhum arquivo enviado" }, { status: 400 });
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json({ success: false, error: "Arquivo muito grande (máx. 10MB)" }, { status: 400 });
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf", "video/mp4"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: "Tipo de arquivo não permitido" }, { status: 400 });
    }

    // In production, upload to S3/R2/etc. For now, return a mock URL
    const url = `/uploads/${Date.now()}-${file.name}`;

    return NextResponse.json({
      success: true,
      data: {
        url,
        name: file.name,
        size: file.size,
        type: file.type,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
