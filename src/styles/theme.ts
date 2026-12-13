export const theme = {
  bg: "#0c0d0b",
  bgRaised: "#161814",
  text: "#f4f1e8",
  muted: "#c8c2b4",
  faint: "#8d887c",
  line: "rgba(244, 241, 232, 0.14)",
  red: "#ff2a2a",
  leaf: "#7dbe3b",
  accent: "#ff2a2a",
  border: "rgba(244, 241, 232, 0.14)",
  mode: "dark" as const,
};

export type AppTheme = typeof theme;
