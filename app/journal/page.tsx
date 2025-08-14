"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import page from "../page";

type Entry = {
  id: number;
  author: "nashville" | "vincent";
  text: string;
  date: Date;
};

const EMOJIS = [
  "😊", "🌟", "❤️", "🔥", "🎉", "💡", "😂", "🙌", "✨", "🥳",
  "🤩", "🎶", "🌈", "💖", "😎", "🤗", "🍀", "🌻", "🎈", "💫",
  "🌙", "🦄", "🍎", "🎵", "🌸", "⚡", "🎯", "🍩", "🐱", "💥",
  "🍕", "🚀", "🌊", "📚", "💼", "🎬", "🌺", "🌞", "🎂", "🥰",
  "🌍", "🍓", "🎁", "🐶", "🧩", "📷", "🍉", "🌴", "🍦", "🎤"
];

export default function JournalPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState<"nashville" | "vincent">("nashville");

  const handleAddEntry = () => {
    const wordCount = text.trim().split(/\s+/).length;
    if (wordCount < 20) {
      alert("Please enter at least 20 words.");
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

  const addEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
  };

  return (
    <main
      style={{
        margin: "auto",
        padding: "2rem",
        minHeight: "100vh",
        maxWidth: 700,
        backgroundColor: author === "nashville" ? "#FFDAB9" : "#D3D3D3",
        fontFamily: "sans-serif",
      }}
    >
      <button
        onClick={() => router.push("/")}
        style={{
          marginBottom: "1.5rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#6c63ff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        Home
      </button>

      <h1
        style={{
          color: "#AAA0C5",
          textAlign: "center",
          fontSize: "2.5rem",
          marginBottom: "2rem",
        }}
      >
        Nalicent Journal
      </h1>

      <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        <label style={{ marginRight: "2rem" }}>
          <input
            type="radio"
            checked={author === "nashville"}
            onChange={() => setAuthor("nashville")}
          />{" "}
          Nashville
        </label>
        <label>
          <input
            type="radio"
            checked={author === "vincent"}
            onChange={() => setAuthor("vincent")}
          />{" "}
          Vincent
        </label>
      </div>

      <div
        style={{
          marginBottom: "1rem",
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          fontSize: "1.5rem",
          cursor: "pointer",
          flexWrap: "wrap",
        }}
      >
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => addEmoji(emoji)}
            style={{
              background: "none",
              border: "none",
              padding: "0.2rem",
              userSelect: "none",
            }}
            aria-label={`Add emoji ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <textarea
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something beautiful… (min. 20 words)"
        style={{
          width: "100%",
          fontSize: "1rem",
          padding: "1rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          resize: "vertical",
        }}
      />

      <button
        onClick={handleAddEntry}
        style={{
          marginTop: "1rem",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#8A7CA8",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Add Entry
      </button>

      <section style={{ marginTop: "3rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>History</h2>
        {entries.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555" }}>No entries yet.</p>
        ) : (
          entries.map(({ id, author, text, date }) => (
            <div
              key={id}
              style={{
                backgroundColor: "#fff",
                borderRadius: 10,
                padding: "1rem",
                marginBottom: "1.5rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>
                {author === "nashville" ? "Nashville" : "Vincent"}
              </div>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.5" }}>
                {text}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#888",
                  marginTop: "0.75rem",
                  textAlign: "right",
                }}
              >
                {new Date(date).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
