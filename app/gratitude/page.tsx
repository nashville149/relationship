"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

type Entry = {
  id: number;
  author: "nashville" | "vincent";
  text: string;
  date: Date;
};

const GRATITUDE_EMOJIS = [
  "🙏", "🌸", "🌟", "💖", "🍀", "✨", "🌈", "🎉", "😊", "💫",
];

const RANDOM_QUOTES = [
  "Gratitude turns what we have into enough.",
  "Start each day with a grateful heart.",
  "Gratitude is the best attitude.",
  "Count your blessings, not your problems.",
  "Gratitude unlocks the fullness of life.",
];

export default function GratitudePage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState<"nashville" | "vincent">("nashville");
  const [filter, setFilter] = useState<"all" | "nashville" | "vincent">("all");
  const [randomQuote, setRandomQuote] = useState("");

  useEffect(() => {
    const quote =
      RANDOM_QUOTES[Math.floor(Math.random() * RANDOM_QUOTES.length)];
    setRandomQuote(quote);
  }, []);

  const handleAddEntry = () => {
    const wordCount = text.trim().split(/\s+/).length;
    if (wordCount < 5) {
      alert("Please enter at least 5 words.");
      return;
    }

    const newEntry: Entry = {
      id: Date.now(),
      author,
      text,
      date: new Date(),
    };

    setEntries([newEntry, ...entries]);
    setText("");
  };

  const filteredEntries =
    filter === "all"
      ? entries
      : entries.filter((entry) => entry.author === filter);

  // Group entries by date string (YYYY-MM-DD)
  const groupedEntries = filteredEntries.reduce((groups, entry) => {
    const dateKey = entry.date.toISOString().split("T")[0];
    if (!groups[dateKey]) groups[dateKey] = [];
    groups[dateKey].push(entry);
    return groups;
  }, {} as Record<string, Entry[]>);

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#4B004B", // deep plum
        padding: "2rem",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <Link href="/" style={{ color: "#eee", marginBottom: "1.5rem", display: "inline-block" }}>
        ← Home
      </Link>

      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>
        🙏 Gratitude Journal
      </h1>

      <p
        style={{
          fontStyle: "italic",
          textAlign: "center",
          marginBottom: "2rem",
          color: "#D8BFD8",
        }}
      >
        {randomQuote}
      </p>

      <div style={{ marginBottom: "1rem", textAlign: "center" }}>
        <label style={{ marginRight: "1rem" }}>
          <input
            type="radio"
            name="filter"
            checked={filter === "all"}
            onChange={() => setFilter("all")}
          />{" "}
          All
        </label>
        <label style={{ marginRight: "1rem" }}>
          <input
            type="radio"
            name="filter"
            checked={filter === "nashville"}
            onChange={() => setFilter("nashville")}
          />{" "}
          Nashville
        </label>
        <label>
          <input
            type="radio"
            name="filter"
            checked={filter === "vincent"}
            onChange={() => setFilter("vincent")}
          />{" "}
          Vincent
        </label>
      </div>

      <div
        style={{
          marginBottom: "1rem",
          display: "flex",
          gap: "0.5rem",
          justifyContent: "center",
          fontSize: "1.5rem",
          cursor: "pointer",
          flexWrap: "wrap",
        }}
      >
        {GRATITUDE_EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => setText((prev) => prev + emoji)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              userSelect: "none",
            }}
            aria-label={`Add emoji ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your gratitude (min. 5 words)..."
        style={{
          width: "100%",
          fontSize: "1rem",
          padding: "1rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          resize: "vertical",
          marginBottom: "1rem",
          color: "#333",
          backgroundColor: "#fff",
        }}
      />

      <div style={{ marginBottom: "1rem", textAlign: "center" }}>
        <label style={{ marginRight: "1.5rem" }}>
          <input
            type="radio"
            name="author"
            checked={author === "nashville"}
            onChange={() => setAuthor("nashville")}
          />{" "}
          Nashville
        </label>
        <label>
          <input
            type="radio"
            name="author"
            checked={author === "vincent"}
            onChange={() => setAuthor("vincent")}
          />{" "}
          Vincent
        </label>
      </div>

      <button
        onClick={handleAddEntry}
        style={{
          display: "block",
          margin: "0 auto 2rem auto",
          padding: "0.75rem 2rem",
          backgroundColor: "#9B30FF",
          border: "none",
          borderRadius: "6px",
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add Gratitude
      </button>

      <section>
        {Object.keys(groupedEntries).length === 0 && (
          <p style={{ textAlign: "center", color: "#ccc" }}>
            No gratitude entries yet.
          </p>
        )}

        {Object.entries(groupedEntries).map(([date, entries]) => (
          <div key={date} style={{ marginBottom: "2rem" }}>
            <h3 style={{ borderBottom: "1px solid #aaa", paddingBottom: "0.25rem" }}>
              {new Date(date).toLocaleDateString(undefined, {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </h3>
            {entries.map(({ id, author, text, date }) => (
              <div
                key={id}
                style={{
                  backgroundColor: author === "nashville" ? "#FFB6C1" : "#000",
                  color: author === "nashville" ? "#000" : "#fff",
                  borderRadius: "8px",
                  padding: "1rem",
                  marginTop: "0.75rem",
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    marginBottom: "0.5rem",
                    textTransform: "capitalize",
                  }}
                >
                  {author}
                </div>
                <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.5" }}>
                  {text}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    marginTop: "0.5rem",
                    textAlign: "right",
                    opacity: 0.7,
                  }}
                >
                  {new Date(date).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </main>
  );
}