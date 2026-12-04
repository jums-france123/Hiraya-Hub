export const pageThemes = {
  home: `
    radial-gradient(circle at bottom right,
      #f0caa5 0%,
      #eeecdd 75%)
  `,

  biology: `
    radial-gradient(circle at bottom right,
      #a8e6cf 0%,
      #f5faf7 75%)
  `,

  "earthScience": `
    radial-gradient(circle at bottom right,
      #b7d3e8 0%,
      #afc8c6 50%,
      #d8d8c0 100%)
  `,

  astronomy: `
    radial-gradient(circle at bottom right,
      #b870ad 0%,
      #c99ac1 50%,
      #d8c0cf 100%)
  `,

  algebra: `
    radial-gradient(circle at bottom right,
      #7bd1c9 0%,
      #bcd9d9 100%)
  `,

  geometry: `
    radial-gradient(circle at bottom right,
      #8ba0c8 0%,
      #dde8f8 100%)
  `,

  statistics: `
    radial-gradient(circle at bottom right,
      #ddebf5 0%,
      #f5f3e7 100%)
  `,

  html: `
    radial-gradient(circle at bottom right,
      #ffe7d6 0%,
      #f7d6cc 50%,
      #fff8f5 100%)
  `,

  css: `
    radial-gradient(circle at bottom right,
      #b7d8ff 0%,
      #cfe4ff 50%,
      #eaf4ff 100%)
  `,

  javascript: `
    radial-gradient(circle at bottom right,
      #ffe96a 0%,
      #fff4b8 50%,
      #fffbe6 100%)
  `
};

export function applyPageTheme(themeName) {
  document.documentElement.style.setProperty(
    "--navbar-bg",
    pageThemes[themeName]
  );
}