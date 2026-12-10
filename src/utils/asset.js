// Collect every image/icon in /assets and return its final URL
const files = import.meta.glob("/assets/**/*.{png,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

// Usage: asset("images/ruby-ring.png")
export const asset = (path) => files[`/assets/${path}`];
