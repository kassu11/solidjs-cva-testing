import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'
import scopedStyling from "./scoped-styling.js";

export default defineConfig({
  plugins: [solid(), scopedStyling()],
})
