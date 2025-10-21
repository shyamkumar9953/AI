import { useState } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Prism from "prismjs";
import Editor from "react-simple-code-editor";
import axios from "axios";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import "./App.css";

export default function App() {
  const [code, setCode] = useState(`// Write some JavaScript and click "Review Code"
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Ensure backend URL is loaded from .env
  const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || "").trim();

  const highlight = (codeText) =>
    Prism.highlight(codeText, Prism.languages.javascript, "javascript");

  async function handleReview() {
    setError("");
    setLoading(true);
    try {
      if (!BACKEND_URL) {
        throw new Error("VITE_BACKEND_URL is not set in .env");
      }

      // ✅ Send to backend `/api/ask`
      const res = await axios.post(`${BACKEND_URL}/api/ask`, { code });

      const data = res?.data;
      const text =
        typeof data === "string"
          ? data
          : data?.review || JSON.stringify(data, null, 2);

      setReview(text);
    } catch (err) {
      setError(err?.response?.data?.error || err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Code Review Playground</h1>
        <p className="subtitle">
          Paste code on the left → get a Markdown review on the right
        </p>
      </header>

      <main className="main">
        <section className="left">
          <div className="editor-wrapper">
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={highlight}
              padding={16}
              className="editor"
              textareaId="code-textarea"
              preClassName="language-javascript"
            />
          </div>

          <div className="actions">
            <button className="btn" onClick={handleReview} disabled={loading}>
              {loading ? "Reviewing..." : "Review Code"}
            </button>
            {error && <span className="error">{error}</span>}
          </div>
        </section>

        <section className="right">
          <Markdown rehypePlugins={[rehypeHighlight]}>
            {review || "_No review yet._"}
          </Markdown>
        </section>
      </main>
    </div>
  );
}
