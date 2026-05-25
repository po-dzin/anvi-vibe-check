import { deleteReflection } from "@/lib/reflection-store";

export async function DELETE(_request, context) {
  const { id } = await context.params;

  if (!id) {
    return Response.json({ error: "Reflection id is required." }, { status: 400 });
  }

  const didDelete = deleteReflection(id);

  if (!didDelete) {
    return Response.json({ error: "Reflection not found." }, { status: 404 });
  }

  return Response.json({ success: true });
}
