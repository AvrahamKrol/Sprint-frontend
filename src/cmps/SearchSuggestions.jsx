const suggestions = [
  'Compose original background music',
  'Translate your content into French',
  'Build a custom WordPress',
]

export function SearchSuggestions({ onSelect }) {
  return (
    <div className="search-suggestions">
      <ul className="suggestion-list">
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button type="button" onClick={() => onSelect(suggestion)}>
              <span>{suggestion}</span>
              <span className="suggestion-arrow">
                <img src="/icons/arrow-suggestions.svg" alt="arrow link" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
