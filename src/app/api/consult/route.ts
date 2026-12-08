console.log("🔥 CONSULT API LOADED");
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  console.log("API KEY FOUND:", !!apiKey);

  if (!apiKey) {
    console.log("API KEY:", apiKey);

    return NextResponse.json(
      { error: "Missing ANTHROPIC_API_KEY" },
      { status: 500 }
    );
  }

  try {
    const { systemPrompt, userPrompt } = await request.json();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 4000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    const data = await response.json();
   
  console.log("CLAUDE RESPONSE:");
console.log(JSON.stringify(data, null, 2));
    

    if (!response.ok) {
      console.log("Anthropic Error:", data);
    
      return NextResponse.json(
        { error: data.error?.message || "Anthropic request failed" },
        { status: response.status }
      );
    }

    const text = (data.content || [])
      .map((block: { type: string; text?: string }) =>
        block.type === "text" ? block.text || "" : ""
      )
      .join("");

    return NextResponse.json({ text });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate consultation",
      },
      { status: 500 }
    );
  }
}
