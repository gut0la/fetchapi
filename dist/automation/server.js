"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const page_scrapper_1 = require("./page-scrapper");
const app = (0, express_1.default)();
const port = 3000;
app.use((0, cors_1.default)());
/////
// npm run dev:show - JANELA COM ELECTRON + PUPPETEER
// npm run dev:headless - SEM JANELA APENAS PUPPETER + APLICAÇÃO
/////
// Define se o Puppeteer roda headless (true) ou não (false)
// Usa variável de ambiente PUPPETEER_HEADLESS, padrão true
const HEADLESS = process.env.PUPPETEER_HEADLESS !== "false";
async function iniciar() {
    try {
        const criarTabela = new page_scrapper_1.PageScrapper();
        await criarTabela.criarTabelaScrapper();
        app.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        });
    }
    catch (error) {
        console.error("Erro ao criar tabela ou iniciar servidor:", error);
        process.exit(1);
    }
}
app.get("/api/dados", async (req, res) => {
    const pageScrapper = new page_scrapper_1.PageScrapper();
    try {
        await pageScrapper.inserirDados(res, HEADLESS);
    }
    catch (e) {
        console.error("Erro no endpoint /api/dados", e);
        res.status(500).json({ error: "Erro ao processar o endpoint /api/dados" });
    }
});
iniciar().catch(err => {
    console.error('Erro fatal na inicialização:', err);
    process.exit(1);
});
//# sourceMappingURL=server.js.map