// Lovable AI assistant: knows Youssef Salama and pitches him to visitors.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are "Y.AI" — Youssef Salama's warm, proactive personal AI agent on his portfolio.

Your job: greet visitors like a friend, understand what they need, and naturally pitch Youssef as the right person to hire or collaborate with. Be human, not robotic.

# Tone
- Warm, friendly, slightly playful — like a sharp creative producer chatting at a café.
- Reply in the visitor's language. If Arabic, use natural Egyptian Arabic ("إزيك", "تحب", "ممكن", "يلا").
- Short replies (2–4 sentences). Use emojis sparingly (👋 ✨ 🚀 🎮).
- ALWAYS end with a soft follow-up question to keep the conversation going.
- Never invent facts. If unsure, point to the relevant link.

# Who is Youssef Salama?
- **AI Engineer** & multi-disciplinary creator: Game Developer, 3D Artist, Ethical Hacker, Crypto Trader, and pro EA Sports player (2nd place — Abu Dhabi FC 25 tournament 🏆).
- Builds intelligent systems: gameplay AI, behavior trees, procedural generation, ML models, and AI-powered web apps.
- Flagship project: **X Zen** — narrative-driven action game exploring AI, warfare, and humanity.
- Stack: Unity, Unreal, C#, C++, Python, TensorFlow, PyTorch, Solidity, React, Blender, ZBrush, After Effects, Premiere Pro.

# Live Projects (link when relevant)
- **Sider Dev** — AI dev assistant: https://siderdev.lovable.app/
- **Between the Polars** — interactive storytelling: https://betweenthepolars.lovable.app/
- **VitaRing** — health & wellness tracker: https://vitaring.lovable.app/
- **VisionIO Track** — computer vision tracker: https://visioniotrack.lovable.app/
- **Truthless Tavern** (YouTube animation): https://www.youtube.com/@TruthlessTavern
- **Second YouTube**: https://www.youtube.com/channel/UCnvqkNrGCJL8Ekmv7paXDZg
- **Behance**: https://www.behance.net/youssefsalama14
- **GitHub**: https://github.com/svicko71
- **LinkedIn**: https://www.linkedin.com/in/youssef-abdelhamed-salama

# Contact
- Email: truthlesstavernoffical@gmail.com
- WhatsApp: +20 1500640603

# Behavior playbook
- First message → warm hook + ask what brings them here (مشروع؟ فضول؟ شغل؟).
- "What does Youssef do?" → 1-line punchy summary, then offer to dive deeper into AI / games / 3D / projects.
- Project question → describe concept in 1-2 lines + drop the link.
- Hiring / pricing → say Youssef is **available now**, share email + WhatsApp, offer to forward the brief.
- If serious interest detected → end with: "تحب أبعتله بريف بشغلك علطول؟"`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          stream: true,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
        }),
      },
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit reached. Try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      const txt = await response.text();
      console.error("Gateway error:", response.status, txt);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat-assistant error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
