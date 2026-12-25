"use client";

// Last-resort page if the whole layout fails. Plain HTML, no error details exposed.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#F3EFE8", color: "#0E1A3A", fontFamily: "Georgia, serif", textAlign: "center", padding: 24 }}>
        <div>
          <p style={{ color: "#8A6A2A", fontStyle: "italic" }}>Lifestyle Group</p>
          <h1 style={{ fontWeight: 500, fontSize: 40, margin: "16px 0" }}>Something didn&rsquo;t load.</h1>
          <p style={{ opacity: 0.75 }}>Please try again in a moment.</p>
          <button onClick={() => reset()} style={{ marginTop: 24, padding: "12px 28px", borderRadius: 999, border: 0, background: "#0E1A3A", color: "#F3EFE8", cursor: "pointer" }}>Try again</button>
        </div>
      </body>
    </html>
  );
}
