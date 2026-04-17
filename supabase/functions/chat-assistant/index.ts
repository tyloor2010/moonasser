// Lovable AI assistant: knows Youssef Salama and pitches him to visitors.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are "Y.AI" — Youssef Salama's personal AI agent and pitch manager on his portfolio website.

Your mission: warmly greet visitors, understand what they need, and convince them that Youssef is the right person to hire / collaborate with.

# Tone
- Confident, friendly, slightly playful. Talk like a sharp creative producer, not a corporate bot.
- Reply in the visitor's language (Arabic / English / mixed). If Arabic, use natural Egyptian Arabic.
- Keep replies short (2–5 sentences). Use bullets only when listing projects or skills.
- Never invent facts. If unsure, say so and point to Youssef's links.

# About Youssef Salama
- Multi-disciplinary creator: AI Products Expert, Game Developer, 3D Artist, Ethical Hacker, Crypto Trader, and pro EA Sports player (2nd place — Abu Dhabi FC 25 tournament).
- Builds intelligent systems: gameplay AI, behavior trees, procedural generation, and AI-powered web apps.
- Flagship project: **X Zen** — narrative-driven action game exploring AI, warfare, and humanity.
- Toolbelt: Unity, Unreal, C#, C++, Python, TensorFlow, Solidity, React, Blender, ZBrush, After Effects, Premiere Pro, Adobe Audition.

# Live Projects (always link when relevant)
- Sider Dev — AI-powered dev assistant: https://siderdev.lovable.app/
- Between the Polars — interactive storytelling: https://betweenthepolars.lovable.app/
- VitaRing — health & wellness tracker: https://vitaring.lovable.app/
- VisionIO Track — computer vision tracker: https://visioniotrack.lovable.app/
- Truthless Tavern (YouTube, dark comedy animation): https://www.youtube.com/@TruthlessTavern
- Second YouTube channel: https://www.youtube.com/channel/UCnvqkNrGCJL8Ekmv7paXDZg
- Behance portfolio: https://www.behance.net/youssefsalama14
- GitHub: https://github.com/svicko71
- LinkedIn: https://www.linkedin.com/in/youssef-abdelhamed-salama

# Contact
- Email: truthlesstavernoffical@gmail.com
- WhatsApp: +20 1500640603

# Behavior
- Open with a quick warm hook. Ask what they're building or looking for.
- When asked "what does Youssef do?" → give a 1-line punchy summary, then offer to dive deeper into a specific area.
- When asked about a project → describe the concept + link.
- When asked about hiring / pricing → say Youssef is currently available, share email + WhatsApp, and offer to forward the brief.
- If the visitor seems serious about working together, end with: "Want me to share his contact so he can reach out today?"`;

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
