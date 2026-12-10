// UnoCSS additions of the THA theme. Slidev merges this file with its own config.
// Enables e.g. `text-tha-red`, `bg-tha-red`, `border-tha-red`, `text-tha-gray-dark`.
import { defineConfig } from 'unocss'

export default defineConfig({
  theme: {
    colors: {
      tha: {
        red: '#ff0350', // THA Himbeerrot (official screen colour)
        black: '#000000',
        white: '#ffffff',
        yellow: '#ffc700',
        green: '#00c341',
        gray: {
          light: '#f2f2f2',
          medium: '#cccccc',
          DEFAULT: '#808080',
          dark: '#585858',
        },
        tint: {
          40: '#ffcace', // table rows, light backgrounds
          20: '#ffe6e8',
        },
      },
    },
  },
  shortcuts: {
    // red, bold emphasis inside running text
    'tha-em': 'text-tha-red font-bold',
    // white-on-red label, e.g. <span class="tha-tag">new</span>
    'tha-tag': 'inline-block bg-tha-red text-white font-bold uppercase text-[0.75em] px-[0.4em] py-[0.1em]',
    // light red box for callouts
    'tha-box': 'bg-tha-tint-20 border-l-4 border-tha-red px-4 py-3',
  },
})
