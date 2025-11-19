"use client";
import { useEffect, useState } from 'react';

export default function Checklist({ id, items }: { id: string; items: { key: string; label: string }[] }) {
  const storageKey = `checklist:${id}`;
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try { setChecked(JSON.parse(saved)); } catch {}
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checked));
  }, [checked, storageKey]);

  return (
    <div className="checklist">
      {items.map(item => (
        <label key={item.key} className="check-item">
          <input
            type="checkbox"
            checked={!!checked[item.key]}
            onChange={(e) => setChecked(prev => ({ ...prev, [item.key]: e.target.checked }))}
          />
          <span>{item.label}</span>
        </label>
      ))}
    </div>
  );
}
