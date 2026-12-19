export function ModelLogo({ name }: { name: string }) {
  const s = { width: 16, height: 16, flexShrink: 0 as const };

  switch (name) {
    case "Muse AI":
      return (
        <img
          src="/assets/reflex-logo.png"
          alt=""
          width={16}
          height={16}
          style={{ ...s, borderRadius: "50%", objectFit: "cover" }}
        />
      );
    case "OpenAI":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" style={s} aria-hidden="true">
          <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4.04 14.04A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86-5.83-3.39 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.41-.66Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68l-.01 6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
        </svg>
      );
    case "Anthropic":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" style={s} aria-hidden="true">
          <path d="M13.83 3h-3.16l5.96 18h3.16L13.83 3Zm-6.66 0L1.21 21h3.22l1.2-3.82h6.08L12.91 21h3.22L10.17 3H7.17Zm-.56 11.4 2.06-6.56 2.06 6.56H6.61Z" />
        </svg>
      );
    case "Gemini":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" style={s} aria-hidden="true">
          <path d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10Z" />
        </svg>
      );
    case "OpenRouter":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" style={s} aria-hidden="true">
          <circle cx="5" cy="12" r="2.5" />
          <circle cx="19" cy="6" r="2.5" />
          <circle cx="19" cy="18" r="2.5" />
          <path d="M7.5 12h4l5-6M11.5 12l5 6" />
        </svg>
      );
    case "Ollama":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={s} aria-hidden="true">
          <path d="M7 10V5l2.5 2.5h5L17 5v5c1.2 1.2 2 2.8 2 4.8 0 3.4-3.1 6.2-7 6.2s-7-2.8-7-6.2c0-2 .8-3.6 2-4.8Z" />
          <circle cx="9.5" cy="13.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
        </svg>
      );
    case "vLLM":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" style={s} aria-hidden="true">
          <path d="M3 4h4.2l4.8 11.4L16.8 4H21l-7.2 16h-3.6L3 4Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" style={s} aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
        </svg>
      );
  }
}
