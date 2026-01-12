const unistylesPluginOptions = {
  root: 'src',
  autoProcessImports: ['react-native-unistyles'],
  debug: false,
};

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['react-native-unistyles/plugin', unistylesPluginOptions],
    ['react-native-reanimated/plugin'],
  ],
};
