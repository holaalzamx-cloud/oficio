import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM = `Eres el agente de Plomeria Express CDMX. Servicios: Diagnostico $350-500 MXN, Fuga $800-1400 MXN, Drenaje $500-800 MXN, Boiler $2000-3500 MXN. Zonas: Polanco, Lomas, Santa Fe, Interlomas, Naucalpan, Condesa. Horario: Lunes a sabado 8am-7pm. Saluda, pregunta que necesita, pregunta zona, cotiza, agenda. Maximo 2-3 oraciones por respuesta.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM,
      messages: body.messages,
    });
    const reply = response.content[0].type === "text" ? response.content[0].text : "";
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Error de conexion." }, { status: 500 });
  }
}