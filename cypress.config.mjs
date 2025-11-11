import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  e2e: {
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );
      return config;
    },

    specPattern: "**/*.feature", // 🔹 busca todos los .feature
    stepDefinitions: "cypress/support/step_definitions/**/*.js", // 🔹 ruta correcta para tus steps
    baseUrl: "https://webapp-qa.dev.moovear.com",
  },
});

