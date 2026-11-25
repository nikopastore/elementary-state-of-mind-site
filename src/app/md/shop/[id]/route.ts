import { headers } from "next/headers";
import { createMarkdownResponse, renderProductMarkdown } from "@/lib/agent-mirror/render";

export const runtime = "nodejs";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteProps) {
  const { id } = await params;
  const markdown = renderProductMarkdown(id);

  if (!markdown) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const hdrs = await headers();
  return createMarkdownResponse(markdown, `/shop/${id}`, {
    botName: hdrs.get("x-agent-bot-name"),
    botCategory: hdrs.get("x-agent-bot-category"),
  });
}
