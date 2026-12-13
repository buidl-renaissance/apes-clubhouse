import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  html {
    color-scheme: dark;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: "Barlow", "Avenir Next", "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  img {
    max-width: 100%;
  }

  button,
  input,
  textarea {
    font: inherit;
  }
`;
