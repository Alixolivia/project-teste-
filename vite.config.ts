import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// This just tells Vite: "this project uses React". That's it.
export default defineConfig({
  plugins: [react()],
});
