import { addReflection, getReflections } from "@/lib/reflection-store";

export async function GET() {
  return Response.json({ reflections: getReflections() });
}

export async function POST(request) {
  const body = await request.json();
  const text = body?.text?.trim();

  if (!text) {
    return Response.json(
      { error: "Reflection text is required." },
      { status: 400 }
    );
  }

  const reflection = addReflection(text);
  return Response.json({ reflection }, { status: 201 });
}
