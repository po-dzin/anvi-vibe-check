import { beforeEach, describe, expect, it } from "vitest";

import { GET, POST } from "@/app/api/reflections/route";
import { DELETE } from "@/app/api/reflections/[id]/route";
import { resetReflections } from "@/lib/reflection-store";

describe("/api/reflections", () => {
  beforeEach(() => {
    resetReflections();
  });

  it("creates a reflection with a sentiment score", async () => {
    const response = await POST(
      new Request("http://localhost/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: "I feel calm and relieved after wrapping the sprint."
        })
      })
    );

    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.reflection.sentiment).toBe("Positive");
    expect(data.reflection.text).toBe(
      "I feel calm and relieved after wrapping the sprint."
    );
  });

  it("rejects an empty reflection body", async () => {
    const response = await POST(
      new Request("http://localhost/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: "   "
        })
      })
    );

    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe("Reflection text is required.");
  });

  it("lists saved reflections with newest first", async () => {
    await POST(
      new Request("http://localhost/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: "I felt good about finishing my tasks."
        })
      })
    );
    await POST(
      new Request("http://localhost/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: "I feel sad and drained now."
        })
      })
    );

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.reflections).toHaveLength(2);
    expect(data.reflections[0].text).toBe("I feel sad and drained now.");
    expect(data.reflections[0].sentiment).toBe("Negative");
  });

  it("deletes an existing reflection", async () => {
    const createResponse = await POST(
      new Request("http://localhost/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: "I am ready to remove this entry."
        })
      })
    );
    const created = await createResponse.json();

    const deleteResponse = await DELETE(new Request("http://localhost"), {
      params: Promise.resolve({ id: created.reflection.id })
    });
    const listResponse = await GET();
    const listed = await listResponse.json();

    expect(deleteResponse.status).toBe(200);
    expect(listed.reflections).toHaveLength(0);
  });
});
