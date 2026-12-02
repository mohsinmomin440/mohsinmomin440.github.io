export function GitHubIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function TechIcon({ id, className = "w-6 h-6" }) {
  switch (id) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 8H15.5L15.1 11.5H9L9.3 14.8L12 15.6L14.7 14.8L14.9 12.8" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 8H16L15.4 11.8H9.2M15.4 11.8L14.8 15.4L12 16.3L9.2 15.4L9 13.8" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 11V16C10.5 17 9.8 17.6 8.9 17.6C8.2 17.6 7.7 17.3 7.4 16.9" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.5 12C16.1 11.4 15.4 11.1 14.6 11.1C13.6 11.1 13 11.7 13 12.5C13 13.4 13.7 13.8 14.8 14.1C15.9 14.4 16.7 14.8 16.7 15.9C16.7 17 15.8 17.6 14.6 17.6C13.5 17.6 12.8 17.1 12.4 16.4" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#356AE6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.8 15.8V8.2L16.8 18" stroke="#356AE6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.2V12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5C9.5 6.5 8 7.8 7.4 10.3C8.3 9.1 9.4 8.7 10.6 9C11.3 9.2 11.8 9.7 12.3 10.2C13.2 11.1 14.2 12.1 16.4 12.1C18.9 12.1 20.4 10.8 21 8.3C20.1 9.5 19 9.9 17.8 9.6C17.1 9.4 16.6 8.9 16.1 8.4C15.2 7.5 14.2 6.5 12 6.5ZM7.6 12.1C5.1 12.1 3.6 13.4 3 15.9C3.9 14.7 5 14.3 6.2 14.6C6.9 14.8 7.4 15.3 7.9 15.8C8.8 16.7 9.8 17.7 12 17.7C14.5 17.7 16 16.4 16.6 13.9C15.7 15.1 14.6 15.5 13.4 15.2C12.7 15 12.2 14.5 11.7 14C10.8 13.1 9.8 12.1 7.6 12.1Z"
            stroke="#356AE6"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.5 14.5H11M7.5 12H10.5M7.5 9.5H11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.5 9.8L17 14.5M17 9.8L13.5 14.5" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "rest":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18.5" cy="7" r="2.5" stroke="#356AE6" strokeWidth="1.7" />
          <circle cx="18.5" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 11L16 7.8M8 13L16 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3C9 6.5 7.5 9.5 7.5 13C7.5 16.4 9.5 19 12 20.5C14.5 19 16.5 16.4 16.5 13C16.5 9.5 15 6.5 12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 8.5V21" stroke="#356AE6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#356AE6" strokeWidth="1.7" />
          <path d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "reactnative":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="11.5" r="1.4" fill="#356AE6" />
          <ellipse cx="12" cy="11.5" rx="3.8" ry="1.8" stroke="#356AE6" strokeWidth="1.3" />
          <ellipse cx="12" cy="11.5" rx="3.8" ry="1.8" transform="rotate(60 12 11.5)" stroke="#356AE6" strokeWidth="1.3" />
          <line x1="10.5" y1="18.3" x2="13.5" y2="18.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.5 3.5L5.5 11.5L8 14L18.5 3.5H13.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M13.5 11.2L9.2 15.5L13.5 19.8H18.5L14.2 15.5L18.5 11.2H13.5Z" stroke="#356AE6" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17" cy="9" r="2.2" stroke="#356AE6" strokeWidth="1.7" />
          <path d="M7 8.2V15.8M7 13C7 10.8 9 9 14.8 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return <GitHubIcon className={className} />;
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.5 3.8L20.2 5.6V18.4L16.5 20.2L4.5 9.4L6.3 7.8L16.5 15.2V8.8L6.3 16.2L4.5 14.6L16.5 3.8Z" stroke="#356AE6" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5H9.3C7.8 3.5 6.5 4.7 6.5 6.2C6.5 7.7 7.8 9 9.3 9H12V3.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 3.5H14.7C16.2 3.5 17.5 4.7 17.5 6.2C17.5 7.7 16.2 9 14.7 9H12V3.5Z" stroke="#356AE6" strokeWidth="1.6" />
          <path d="M12 9H9.3C7.8 9 6.5 10.2 6.5 11.7C6.5 13.2 7.8 14.5 9.3 14.5H12V9Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 14.5H9.3C7.8 14.5 6.5 15.7 6.5 17.2C6.5 18.7 7.8 20 9.3 20C10.8 20 12 18.7 12 17.2V14.5Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="14.7" cy="11.7" r="2.7" stroke="#356AE6" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}
