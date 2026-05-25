import { describe, expect, it } from "vitest";

import { categorizeSentiment, scoreReflection } from "@/lib/sentiment";

describe("categorizeSentiment", () => {
  it("returns Positive when positive words dominate", () => {
    expect(
      categorizeSentiment("I feel calm, grateful, and proud of today's win.")
    ).toBe("Positive");
  });

  it("returns Negative when negative words dominate", () => {
    expect(
      categorizeSentiment("I am overwhelmed, tired, and frustrated.")
    ).toBe("Negative");
  });

  it("returns Neutral when the tone is mixed or unclear", () => {
    expect(
      categorizeSentiment("Today felt calm but also a little tired.")
    ).toBe("Neutral");
  });
});

describe("scoreReflection", () => {
  it("wraps the sentiment in a scoring payload", () => {
    expect(scoreReflection("I feel hopeful after a good day.")).toEqual({
      sentiment: "Positive"
    });
  });
});
