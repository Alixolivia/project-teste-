/**
 * SearchBar.tsx
 * --------------
 * A simple text box. Whatever the user types gets sent up to the parent
 * component (App.tsx) through the onChange function, so App.tsx can
 * update its filters state.
 */

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (newValue: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <Search size={18} color="var(--color-muted)" />
      <input
        type="text"
        placeholder="Search movies by title..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
