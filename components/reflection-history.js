const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short"
});

function formatDate(timestamp) {
  return dateFormatter.format(new Date(timestamp));
}

export default function ReflectionHistory({
  deletingId,
  entries,
  error,
  onDelete
}) {
  const hasEntries = entries.length > 0;

  return (
    <section className="card">
      <div className="card-header">
        <h2>Reflection History</h2>
        <p>Your recent moods, gathered in one place.</p>
        {error ? (
          <p className="error history-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      {!hasEntries ? (
        <div className="empty-state">
          <strong>No reflections yet</strong>
          <p>Your latest entry will appear here.</p>
        </div>
      ) : (
        <div className="entries">
          {entries.map((entry) => (
            <article className="entry" key={entry.id}>
              <header>
                <div className="entry-top">
                  <span className={`pill pill-${entry.sentiment.toLowerCase()}`}>
                    {entry.sentiment}
                  </span>
                  <button
                    aria-label="Delete reflection"
                    className="entry-delete"
                    disabled={deletingId === entry.id}
                    onClick={() => onDelete(entry.id)}
                    type="button"
                  >
                    {deletingId === entry.id ? "…" : "×"}
                  </button>
                </div>
                <time
                  className="timestamp"
                  dateTime={entry.createdAt}
                  suppressHydrationWarning
                >
                  {formatDate(entry.createdAt)}
                </time>
              </header>
              <p>{entry.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
