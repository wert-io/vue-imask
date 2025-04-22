import { babel } from '@rollup/plugin-babel';
import multi from 'rollup-plugin-multi-input';
import replace from '@rollup/plugin-replace';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import pkg from './package.json' with { type: 'json' };


const globals = {
  imask: 'IMask',
  vue: 'Vue',
  'vue-demi': 'VueDemi',
  '@vue/composition-api': 'vueCompositionApi',
};

const extensions = ['.js', '.ts'];
const input = ['src/**/*.ts', 'src/**/*.js', '!src/**/*.d.ts', '!src/**/*.d.ts.map'];
const commonPlugins = [
  nodeResolve({ extensions }),
  commonjs(),
  babel({
    extensions,
    rootMode: 'upward',
    babelHelpers: 'runtime',
    include: input,
  }),
];


export default [
  {
    input: 'src/index.ts',
    external: Object.keys(globals),
    output: {
      name: 'VueIMask',
      file: pkg.main,
      format: 'umd',
      sourcemap: true,
      globals,
      interop: 'auto',
    },
    plugins: commonPlugins,
  },
  {
    input,
    external: [...Object.keys(globals), 'imask/esm', 'imask/esm/imask'],
    output: {
      format: 'esm',
      dir: 'esm',
    },
    plugins: [
      replace({
        "from 'imask'": "from 'imask/esm/imask'",
        "import 'imask'": "import 'imask/esm'",
        delimiters: ['', ''],
        preventAssignment: true,
      }),
      multi({
        transformOutputPath: (output, input) => {
          // Skip .d.ts.map files
          if (input.endsWith('.d.ts.map')) return false;
          return output;
        }
      }),
      ...commonPlugins,
    ]
  },
  {
    input: 'src/index.ts',
    external: Object.keys(globals),
    output: {
      name: 'VueIMask',
      file: 'dist/vue-imask.cjs',
      format: 'cjs',
      sourcemap: true,
      globals,
      interop: 'auto',
    },
    plugins: commonPlugins,
  },
];
