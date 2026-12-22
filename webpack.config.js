const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: './src/module.ts',
  devtool: 'source-map',
  output: { path: path.resolve(__dirname, 'dist'), filename: 'module.js', library: { type: 'amd' }, clean: true },
  externals: ['react', 'react-dom', '@grafana/data'],
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  module: { rules: [{ test: /\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/ }] },
  plugins: [new CopyPlugin({ patterns: [{ from: 'src/plugin.json' }, { from: 'src/img', to: 'img' }, { from: 'README.md' }] })],
};
