import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

function handleSummary(data) {
    return {
        "resultados-performance.html": htmlReport(data),
        "resultados-performance.json": JSON.stringify(data),
    };
}

export { handleSummary };
