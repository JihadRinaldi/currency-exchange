import React from "react";

type SearchBarProps = {
  searchQuery: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

/**
 * Component for searching and filtering exchange rates
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Filter by currency code (e.g., EUR)"
        aria-label="Search currencies"
        className="search-input"
      />
      {searchQuery && (
        <button
          className="clear-search"
          onClick={() => onSearchChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
};