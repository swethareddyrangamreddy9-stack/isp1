export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        field: "#276749",
        leaf: "#38a169",
        soil: "#7c4a28",
        sun: "#f6ad55",
        sky: "#3182ce"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(20, 83, 45, 0.12)"
      }
    }
  },
  plugins: []
};
