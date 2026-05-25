"use client";

import { useState } from "react";

const MINIMUM_LENGTH = 8;

export default function ReflectionForm({ error, isSubmitting, onSubmit }) {
  const [text, setText] = useState("");
  const trimmedText = text.trim();
  const canSubmit = trimmedText.length >= MINIMUM_LENGTH;
  const helperText = canSubmit
    ? "Ready to save this reflection."
    : `Write at least ${MINIMUM_LENGTH} characters to save this reflection.`;

  async function handleSubmit(event) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    const didSave = await onSubmit(trimmedText);

    if (didSave) {
      setText("");
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Daily Reflection</h2>
        <p>
          Write a few honest lines about your day, your mood, or the thought
          you keep returning to.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="reflection-text">How are you feeling?</label>
          <textarea
            id="reflection-text"
            name="reflection"
            placeholder="I felt surprisingly calm after finishing the hardest task on my list..."
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>

        <div className="actions">
          <div className="actions-copy">
            <p className="helper" role="status">
              {helperText}
            </p>
            {error ? (
              <p className="error" role="alert">
                {error}
              </p>
            ) : null}
          </div>
          <button type="submit" disabled={isSubmitting || !canSubmit}>
            {isSubmitting ? "Saving..." : "Save Reflection"}
          </button>
        </div>
      </form>
    </section>
  );
}
