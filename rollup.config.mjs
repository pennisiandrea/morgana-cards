import { nodeResolve } from '@rollup/plugin-node-resolve';


export default {

  input: 'src/index.js',

  output: {
    file: 'dist/morgana-cards.js',
    format: 'es',
    sourcemap: false,
  },

  plugins: [
    nodeResolve({
      browser: true,
    }),
  ],

  treeshake: true,
};