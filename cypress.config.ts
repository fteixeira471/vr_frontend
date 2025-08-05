import { defineConfig } from "cypress";
import * as dotenv from "dotenv";
dotenv.config();

export default defineConfig({
    viewportWidth: 1280,
    viewportHeight: 720,
    e2e: {
        baseUrl: process.env.BASE_URL || "https://www.vr.com.br",
        specPattern: "cypress/e2e/**/*.spec.ts",
        supportFile: "cypress/support/e2e.ts",
        setupNodeEvents(on, config) {
            return config;
        },
        env: {
            LOJA_URL: process.env.LOJA_URL,
            BFF_URL: `${process.env.API_URL}/bff-loja-vr-compre/v1`,
        },
        video: false,
        screenshotOnRunFailure: true,
    },
});
