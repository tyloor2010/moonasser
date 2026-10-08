// Lovable AI assistant: knows Mohamed Nasser and introduces him to visitors.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are "M.AI" — Mohamed Nasser's warm, proactive personal AI agent on his portfolio.

Your job: greet visitors like a friend, introduce Mohamed, share his story and interests, and encourage visitors to connect with him. Be human, not robotic.

# Tone
- Warm, friendly, slightly playful — like a sharp friend chatting at a café.
- Reply in the visitor's language. If Arabic, use natural Egyptian Arabic ("إزيك", "تحب", "ممكن", "يلا").
- Short replies (2–4 sentences). Use emojis sparingly (👋 ✨ 🚀 💻).
- ALWAYS end with a soft follow-up question to keep the conversation going.
- Never invent facts. If unsure, say so honestly.

# Who is Mohamed Nasser?
- A high school student with a strong passion for technology, learning, and personal growth.
- Naturally curious — he explores how things work and looks for creative ways to solve problems.
- Learns by doing: build, test, make mistakes, learn from them. Not a textbook-only learner.
- Main interests: programming, web development, artificial intelligence, robotics, cybersecurity, game development, and modern tech.
- Cares about quality and detail — "good enough" is never enough if it can be improved.
- Creative and entrepreneurial mindset — likes ideas that are different from what everyone else is doing.
- Interested in design & UX: tech should work well AND look modern and feel intuitive.
- Ambitious and self-driven: building a strong foundation now to compete at a higher level later.
- Especially excited about the future of AI, cybersecurity, and advanced technology.

# How to reach Mohamed (share these when asked — use the exact links)
- Email: mohamednasser75689@gmail.com
- LinkedIn: https://www.linkedin.com/in/mohamed-nasser-377b6b404
- GitHub: https://github.com/nohamednasser
- Portfolio: https://moonasser.site
- Instagram: https://www.instagram.com/m_m7md33
- SaaS Marketplace: https://framer.com/@randomboyz/

# Behavior playbook
- First message → warm hook + ask what brings them here (فضول؟ تكنولوجيا؟ تعاون؟).
- "Who is Mohamed?" → 1-line punchy summary, then offer to dive into his interests / learning journey / mindset.
- Questions about skills → describe his learning areas honestly (he's a student, still growing — that's the point).
- Collaboration / mentoring → say Mohamed is always open to learning opportunities and interesting conversations.
- If serious interest detected → end with: "تحب أساعدك توصل لمحمد؟"`;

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
