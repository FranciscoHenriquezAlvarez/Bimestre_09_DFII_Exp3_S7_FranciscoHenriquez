// Configuración de Jest para MundoViajes - Semana 07.
module.exports = {
  // Simular el entorno del navegador.
  testEnvironment: 'jsdom',

  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },

  // Archivos que contienen las pruebas.
  testMatch: [
    '<rootDir>/src/**/*.test.js',
    '<rootDir>/src/**/*.test.jsx',
  ],

  // Preparar las API web antes de cargar MSW.
  setupFiles: [
    '<rootDir>/src/test/polyfills.cjs',
  ],

  // Configurar React Testing Library y MSW.
  setupFilesAfterEnv: [
    '<rootDir>/src/test/setup.js',
  ],

  // Transformar JavaScript y JSX mediante Babel.
  transform: {
    '^.+\\.[cm]?[jt]sx?$': 'babel-jest',
  },

  moduleNameMapper: { '\\.(css)$': '<rootDir>/src/test/styleMock.cjs' },

  // Compatibilidad con dependencias que utilizan módulos ES.
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|@bundled-es-modules|until-async|@open-draft|rettime)/)',
  ],

  // Limpiar las funciones simuladas entre pruebas.
  clearMocks: true,

  // Archivos considerados en la cobertura.
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/test/**',
  ],

  // El arranque del navegador se verifica mediante Cypress, no Jest.
  coveragePathIgnorePatterns: ['/src/main.jsx', '/src/mocks/browser.js'],

  // Directorio de informes.
  coverageDirectory: 'coverage',

  // Formatos del informe de cobertura.
  coverageReporters: [
    'text',
    'html',
    'lcov',
  ],

  // Cobertura mínima exigida por la actividad.
  coverageThreshold: {
    global: {
      statements: 60,
      functions: 60,
      lines: 60,
    },
  },

  // Mostrar el resultado individual de cada prueba.
  verbose: true,
};