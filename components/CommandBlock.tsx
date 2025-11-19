"use client";
import { useState } from 'react';

export default function CommandBlock({ title, lines }: { title?: string; lines: string[] }) {
  const [copied, setCopied] = useState(false);
  const text = lines.join('\n');
  return (
    <div className="section">
      {title && <div className="tag" style={{ marginBottom: 8 }}>{title}</div>}
      <div className="code">
        <button
          className={`copy ${copied ? 'success' : ''}`}
          onClick={() => {
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
        >{copied ? 'Copiado' : 'Copiar'}</button>
        <pre><code>{text}</code></pre>
      </div>
    </div>
  );
}
