import express, {Response as ExpressResponse} from "express";
import cors from "cors";
import {PageScrapper} from "./page-scrapper";


const app = express();
const port = 3000;

app.use(cors());

/////
// npm run dev:show - JANELA COM ELECTRON + PUPPETEER
// npm run dev:headless - SEM JANELA APENAS PUPPETER + APLICAÇÃO
/////


// Define se o Puppeteer roda headless (true) ou não (false)
// Usa variável de ambiente PUPPETEER_HEADLESS, padrão true
const HEADLESS = process.env.PUPPETEER_HEADLESS !== "false";


async function iniciar() {
    try {
        const criarTabela = new PageScrapper();
        await criarTabela.criarTabelaScrapper();

        app.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Erro ao criar tabela ou iniciar servidor:", error);
        process.exit(1);
    }
}

app.get("/api/dados", async (req, res: ExpressResponse) => {
    const pageScrapper = new PageScrapper();
    try {
        await pageScrapper.inserirDados(res, HEADLESS);
    } catch (e) {
        console.error("Erro no endpoint /api/dados", e);
        res.status(500).json({ error: "Erro ao processar o endpoint /api/dados" });
    }
});

iniciar().catch(err => {
    console.error('Erro fatal na inicialização:', err);
    process.exit(1);
});