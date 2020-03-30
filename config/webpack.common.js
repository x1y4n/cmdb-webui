
var webpack = require('webpack');
var HtmlWebpackPlugin = require('html-webpack-plugin');
var ExtractTextPlugin = require('extract-text-webpack-plugin');
var helpers = require('./helpers');
var CopyWebpackPlugin = require('copy-webpack-plugin');
var path = require('path');

module.exports = {
  entry: {
    'polyfills': './src/polyfills.ts',
    'vendor': './src/vendor.ts',
    'app': './src/main.ts'
  },

  resolve: {
    extensions: ['.ts', '.js'],
    alias: {
      'toastr': helpers.root('src', 'assets/global/plugins/bootstrap-toastr/toastr.min.js'),
      'CodeMirror': helpers.root('src', 'assets/global/plugins/codemirror/lib/codemirror.js'),
      'Loading': helpers.root('src', 'assets/loading/loading.js'),
      'swal': helpers.root('src', 'assets/global/plugins/bootstrap-sweetalert/sweetalert.min.js'),
      'datatables.net': helpers.root('src', 'assets/global/scripts/datatable.min.js'),
      'datatables.net-buttons': helpers.root('src', 'assets/global/scripts/datatable.min.js'),
      'ComponentsSelect2': helpers.root('src', 'assets/pages/scripts/components-select2.min.js'),
      'jquery-ui': helpers.root('src', 'assets/jquery-ui/jquery-ui.min.js'),
      'layui': helpers.root('src', 'assets/layui/layui.js')
    }
  },

  module: {
    rules: [

      {
        test: /\.ts$/,
        loaders: [
          {
            loader: 'awesome-typescript-loader',
            options: { configFileName: helpers.root('src', 'tsconfig.json') }
          },
          {
            loader: 'angular2-template-loader'
          }
          ,
          {
            loader: 'angular2-router-loader'
          }
        ]
      },
      {
        test: /\.html$/,
        loader: 'html-loader'
      },
      {
        test: /\.(png|jpe?g|gif|svg|woff|woff2|ttf|eot|ico)$/,
        use: [{
          loader: 'url-loader',
          options: {
            limit: 8192,
            name: 'assets/[name].[hash].[ext]',
          }
        }]
      },
      {
        test: /\.css$/,
        loaders: ExtractTextPlugin.extract({
          loader: ['css-loader?minimize=ture'], // 分离css js 压缩打包后css 
          fallback: 'style-loader'
        }),
        exclude: helpers.root('src', 'app'),
      },
      {
        test: /\.css$/,
        include: helpers.root('src', 'app'),
        loader: 'raw-loader'
      }
    ]
  },

  plugins: [
    // Workaround for angular/angular#11580
    new webpack.ContextReplacementPlugin(
      // The (\\|\/) piece accounts for path separators in *nix and Windows
      /angular(\\|\/)core(\\|\/)@angular/,
      helpers.root('./src'), // location of your src
      {} // a map of your routes
    ),

    new webpack.optimize.CommonsChunkPlugin({
      name: ['app', 'vendor', 'polyfills']
    }),

    new HtmlWebpackPlugin({
      template: 'src/index.html',
      favicon:'src/favicon.ico'
    }),
    new CopyWebpackPlugin([
      {
        from: path.resolve(__dirname, '../resource/**/*'),
        to: path.resolve(__dirname, '../cmdb-webui'),
        toType: 'dir'
      },
      {
        from: path.resolve(__dirname, '../src/config.js'),
        to: path.resolve(__dirname, '../cmdb-webui')
      },

    ]),

    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
      "window.jQuery": "jquery",
      toastr: "toastr",
      CodeMirror: 'CodeMirror',
      Loading: 'Loading',
      swal: 'swal',
      "datatables.net": 'datatables.net',
      'datatables.net-buttons': 'datatables.net-buttons',
      ComponentsSelect2: 'ComponentsSelect2',
      'jquery-ui': 'jquery-ui',
      'layui': 'layui'
    }),



    new webpack.BannerPlugin('CMDB开发版权所有') // banner 
  ]
};


