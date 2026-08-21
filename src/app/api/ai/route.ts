import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    switch (action) {
      case "improve_profile": {
        const suggestions = [
          "Adicione mais habilidades ao seu perfil para aumentar sua visibilidade",
          "Uma descrição detalhada aumenta em 40% as visualizações do perfil",
          "Adicione pelo menos 3 projetos ao portfólio para impressionar clientes",
          "Profissionais com foto recebem 5x mais propostas",
          "Certificações aumentam a confiança dos clientes em 60%",
        ];
        return NextResponse.json({ success: true, data: { suggestions } });
      }
      case "improve_service": {
        const improvements = [
          "Adicione uma descrição mais detalhada com palavras-chave relevantes",
          "Inclua exemplos visuais do seu trabalho no portfólio",
          "Defina pacotes claros com preços competitivos",
          "Adicione perguntas frequentes para reduzir dúvidas dos clientes",
          "Ofereça uma revisão extra para se destacar da concorrência",
        ];
        return NextResponse.json({ success: true, data: { improvements } });
      }
      case "generate_proposal": {
        const { projectTitle, projectDescription } = data || {};
        const proposal = {
          message: `Olá! Vi seu projeto "${projectTitle || "incrível"}" e me identifiquei muito com a proposta. Tenho experiência em projetos similares e posso entregar resultados de alta qualidade dentro do prazo estipulado. Minha abordagem inclui uma fase de planejamento detalhada, followed by desenvolvimento iterativo com entregas parciais para garantir que o projeto esteja sempre alinhado com suas expectativas. Estou disponível para discutir os detalhes e ajustar a proposta conforme necessário.`,
          suggestedBudget: 5000,
          suggestedDeadline: 14,
          keyPoints: ["Comunicação clara e frequente", "Entregas parciais para validação", "Flexibilidade para ajustes", "Suporte pós-entrega"],
        };
        return NextResponse.json({ success: true, data: proposal });
      }
      case "analyze_compatibility": {
        const score = Math.floor(Math.random() * 20) + 80;
        return NextResponse.json({
          success: true,
          data: {
            score,
            reasons: [
              "Habilidades compatíveis com os requisitos",
              "Experiência similar em projetos anteriores",
              "Disponibilidade alinhada com o prazo",
              "Avaliações positivas de clientes anteriores",
            ],
          },
        });
      }
      case "suggest_skills": {
        return NextResponse.json({
          success: true,
          data: {
            skills: ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL", "REST API", "Git"],
          },
        });
      }
      default:
        return NextResponse.json({ success: false, error: "Ação não reconhecida" }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 });
  }
}
