/** @type {import('tailwindcss').Config} */
module.exports = {
      content: [
            "index.html",
            // Or if using `src` directory:
            "./src/**/*.{js,ts,jsx,tsx,mdx}",
      ],
      theme: {
            extend: {
                  colors: {
                        vanilla: "#f3e5ab",
                  },
            },
      },
      plugins: [],
};
