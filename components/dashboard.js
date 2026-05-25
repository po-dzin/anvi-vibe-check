"use client";

import { useState } from "react";
import ReflectionForm from "@/components/reflection-form";
import ReflectionHistory from "@/components/reflection-history";

export default function Dashboard({ initialEntries }) {
  const [entries, setEntries] = useState(initialEntries);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  async function handleCreateReflection(text) {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/reflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error("Unable to save reflection right now.");
      }

      const { reflection } = await response.json();
      setEntries((currentEntries) => [reflection, ...currentEntries]);
      return true;
    } catch (submissionError) {
      setError(submissionError.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteReflection(id) {
    setDeletingId(id);
    setHistoryError("");

    try {
      const response = await fetch(`/api/reflections/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        if (response.status === 404) {
          setEntries((currentEntries) =>
            currentEntries.filter((entry) => entry.id !== id)
          );
          return;
        }

        throw new Error(
          data?.error || "Unable to delete this reflection right now."
        );
      }

      setEntries((currentEntries) =>
        currentEntries.filter((entry) => entry.id !== id)
      );
    } catch (deletionError) {
      setHistoryError(deletionError.message);
    } finally {
      setDeletingId("");
    }
  }

  return (
    <main className="shell">
      <section className="panel">
        <div className="hero">
          <div className="hero-copy">
            <h1>Vibe Check</h1>
            <p>
              A calm place to pause, name the mood of your day, and hold on to
              what mattered.
            </p>
          </div>
          <aside className="hero-card">
            <span className="hero-label">Today&apos;s prompt</span>
            <strong>What moment shaped your energy the most today?</strong>
            <p className="hero-note">
              Start with one detail, then describe how it stayed with you.
            </p>
          </aside>
        </div>

        <div className="grid">
          <ReflectionForm
            error={error}
            isSubmitting={isSubmitting}
            onSubmit={handleCreateReflection}
          />
          <ReflectionHistory
            deletingId={deletingId}
            entries={entries}
            error={historyError}
            onDelete={handleDeleteReflection}
          />
        </div>
      </section>
    </main>
  );
}
