module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './',
            '@/components': './components',
            '@/lib': './lib',
            '@/store': './store',
            '@/theme': './theme',
            '@/types': './types',
            '@/assets': './assets',
          },
        },
      ],
    ],
  };
};
