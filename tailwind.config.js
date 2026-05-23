/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-variant": "#e0e3e5",
        "on-secondary-fixed-variant": "#004299",
        "on-primary-container": "#839ff1",
        "secondary-fixed-dim": "#afc6ff",
        "primary-fixed": "#dbe1ff",
        "on-primary-fixed": "#001849",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-fixed": "#281800",
        "tertiary-container": "#483516",
        "surface-container": "#ebeef0",
        "on-error-container": "#93000a",
        "surface-container-highest": "#e0e3e5",
        "surface-dim": "#d7dadc",
        "primary-fixed-dim": "#b3c5ff",
        "on-primary-fixed-variant": "#22428e",
        "on-tertiary-fixed-variant": "#584323",
        "secondary-fixed": "#d9e2ff",
        "tertiary-fixed-dim": "#e0c298",
        "primary": "#001e59",
        "on-tertiary-container": "#ba9d76",
        "on-secondary": "#ffffff",
        "on-background": "#181c1e",
        "tertiary-fixed": "#fedeb2",
        "outline": "#747682",
        "on-error": "#ffffff",
        "inverse-on-surface": "#eef1f3",
        "background": "#f7fafc",
        "secondary": "#1d5abc",
        "primary-container": "#0d337f",
        "on-secondary-fixed": "#001943",
        "inverse-primary": "#b3c5ff",
        "surface-bright": "#f7fafc",
        "on-primary": "#ffffff",
        "outline-variant": "#c4c6d3",
        "on-surface": "#181c1e",
        "surface-container-high": "#e5e9eb",
        "on-tertiary": "#ffffff",
        "inverse-surface": "#2d3133",
        "error-container": "#ffdad6",
        "surface": "#f7fafc",
        "secondary-container": "#6899fe",
        "surface-tint": "#3d5ba8",
        "on-secondary-container": "#003072",
        "on-surface-variant": "#444651",
        "error": "#ba1a1a",
        "tertiary": "#312004",
        "surface-container-low": "#f1f4f6"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "24px",
        "unit": "4px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "column-gap": "32px"
      },
      fontFamily: {
        "display-lg-mobile": ["Libre Caslon Text"],
        "body-md": ["Hanken Grotesk"],
        "headline-md": ["Libre Caslon Text"],
        "display-lg": ["Libre Caslon Text"],
        "headline-lg-mobile": ["Libre Caslon Text"],
        "body-lg": ["Hanken Grotesk"],
        "headline-lg": ["Libre Caslon Text"],
        "label-md": ["Hanken Grotesk"]
      },
      fontSize: {
        "display-lg-mobile": ["40px", {"lineHeight": "1.2", "fontWeight": "400"}],
        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "400"}],
        "display-lg": ["64px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400"}],
        "headline-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "400"}],
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "headline-lg": ["40px", {"lineHeight": "1.2", "fontWeight": "400"}],
        "label-md": ["14px", {"lineHeight": "1.0", "letterSpacing": "0.05em", "fontWeight": "600"}]
      }
    }
  },
  plugins: [],
}