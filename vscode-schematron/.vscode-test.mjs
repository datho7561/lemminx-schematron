import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
  files: 'out/test/**/*.test.js',
  installExtensions: ['redhat.vscode-xml@0.30.0']
});
