// this import processed by 'rollup-plugin-web-worker-loader' plugin
// check rollup.config.mjs to see how different build types are handled
// This plugin can result cjs modules.

import IndigoWorker from 'web-worker:./../indigoWorker';

export const createIndigoWorker = () => new IndigoWorker();
