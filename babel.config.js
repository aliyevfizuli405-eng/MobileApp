module.exports = {
 presets: ['babel-preset-expo'], // Expo ise: ['babel-preset-expo']
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.js', '.jsx', '.json', '.ios.js', '.android.js'],
        alias: {
          '@components': './src/components',
          '@utils': './src/utils',
          '@assets': './src/assets',
        },
      },
    ],
  ],
};
