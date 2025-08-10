// Metro configuration for React Native
// https://facebook.github.io/metro/docs/configuration

/**
 * Metro configuration file to make Expo and plain React Native cooperate in this monorepo.
 * At the moment this file simply exposes the default settings.
 */

module.exports = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
};