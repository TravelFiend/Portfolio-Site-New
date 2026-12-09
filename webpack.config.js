const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const DotEnv = require('dotenv-webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const { InjectManifest } = require('workbox-webpack-plugin');

const currentTask = process.env.npm_lifecycle_event;
const isProduction =
  currentTask === 'build' || process.env.NODE_ENV === 'production';

const config = {
  context: __dirname,
  entry: './src/index.js',
  output: {
    filename: isProduction ? 'bundle.[fullhash].js' : 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './src/index.html' }),
    new DotEnv({ systemvars: true }),
    new CopyPlugin({
      patterns: [
        {
          from: 'public',
          noErrorOnMissing: true
        }
      ]
    })
  ],
  devtool: isProduction ? false : 'inline-source-map',
  devServer: {
    port: 7890,
    static: false,
    hot: true,
    open: true,
    headers: {
      'Cache-Control': 'no-store'
    }
  },
  mode: isProduction ? 'production' : 'development',
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            cacheDirectory: true,
            envName: isProduction ? 'production' : 'development'
          }
        }
      },
      {
        test: /\.(sc|c)ss$/i,
        use: [
          isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
          'css-loader',
          {
            loader: 'sass-loader',
            options: {
              sassOptions: {
                quietDeps: true
                // Add deprecation IDs here if needed, e.g.:
                // silenceDeprecations: ['import', 'color-functions', 'global-builtin']
              }
            }
          }
        ]
      },
      {
        test: /\.(jpeg|jpg|png|svg|webp|pdf)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/[name][ext]',
          publicPath: '/'
        }
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '...']
  }
};

if (isProduction) {
  config.plugins.push(
    new MiniCssExtractPlugin({ filename: 'main.[fullhash].css' }),
    new InjectManifest({
      swSrc: './src/serviceWorker/ServiceWorker.js',
      swDest: 'sw.js'
    })
  );
}

module.exports = config;
