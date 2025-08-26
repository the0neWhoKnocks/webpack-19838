const { resolve } = require('path');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const ENTRY_PREFIX__CSS = 'css/'; // folder path to dump CSS files in after compilation
const ENTRY_PREFIX__JS = 'js/'; // folder path to dump JS files in after compilation
const conditionNames = [
  'svelte',
  'browser',
  'require',
  'node',
];
const extensions = [
  '.mjs',
  '.js',
  '.svelte',
  '.json',
  '.html',
];
const mainFields = [
  'svelte',
  'browser',
  'module',
  'main',
];
const mode = 'development';
const dev = mode === 'development';

const outputFilename = ({ chunk: { name }, contentHashType }) => {
  let _name;
  
  // Account for dynamic imports that likely won't have path prefixes.
  if (!name.includes('/')) {
    name = `${ENTRY_PREFIX__JS}${name}`;
  }
  
  switch (contentHashType) {
    case 'css/mini-extract': {
      // dump CSS files in a 'css' folder
      const newName = name.replace(new RegExp(`^${ENTRY_PREFIX__JS}`), ENTRY_PREFIX__CSS);
      _name = (name.endsWith('.css'))
        ? '[name]'
        : `${newName}.css`;
      break;
    }
    case 'javascript': {
      _name = (/\.(c|m)?js$/.test(name))
        ? '[name]'
        : `[name].js`;
      break;
    }
  }
  
  return _name;
};

let entry, experiments;
if (process.env.COMPILE_MODULES) {
  entry = {
    'js/sw/constants.mjs': {
      import: resolve(__dirname, './src/sw/constants.mjs'),
      library: { type: 'module' },
    },
  };
  experiments = { outputModule: true };
}
else {
  entry = {
    'js/app': resolve(__dirname, './src/index.js'),
  };
}

const conf = {
  devtool: dev && 'source-map',
  entry,
  experiments,
  mode,
  module: {
    rules: [
      {
        test: /\.(svelte|html)$/,
        use: {
          loader: 'svelte-loader',
          options: {
            emitCss: true,
            hotReload: false,
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: { sourceMap: dev },
          },
        ],
      },
    ],
  },
  optimization: {
    splitChunks: {
      cacheGroups: {
        vendor: {
          chunks: 'initial',
          enforce: true,
          name: 'js/vendor',
          test: /[\\/]node_modules[\\/]/,
        },
      },
    },
  },
  output: {
    // Point sourcemap entries to original disk location (format as URL on Windows)
    devtoolModuleFilenameTemplate: info => resolve(info.absoluteResourcePath).replace(/\\/g, '/'),
    // assigns the name to the files
    chunkFilename: outputFilename,
    filename: outputFilename,
    path: resolve(__dirname, './dist/public'),
    publicPath: '/',
  },
  plugins: [
    new MiniCssExtractPlugin({
      chunkFilename: outputFilename,
      filename: outputFilename,
    }),
  ],
  resolve: { conditionNames, extensions, mainFields },
  stats: {
    children: false,
    entrypoints: false,
  },
};

module.exports = conf;
