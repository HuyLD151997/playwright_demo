import { defineConfig } from "allure";

export default defineConfig({
    name: "Testing 18Automation Report",
    output: "./allure-report",
    historyPath: "./allure-history.jsonl",

    plugins: {
        awesome: {
            options: {
                reportName: "Testing 18Automation Report",
                reportLanguage: "en",
                theme: "dark",
                groupBy: ["epic", "feature", "story"]
            }
        }
    }
})