import { Pool } from "pg";
import { Response } from "express";
import puppeteer from "puppeteer";

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "seguranca_trabalho_app",
    password: "123",
    port: 5432,
});

export class PageScrapper {
    public async criarTabelaScrapper() {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS scrapped_data (
                id SERIAL PRIMARY KEY,
                type VARCHAR(50) NOT NULL,
                data TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
        `);
        console.log("Tabela criada ou já existe");
    }

    public async inserirDados(res: Response, headless = true) {
        let browser;
        try {
            browser = await puppeteer.launch({ headless, defaultViewport: null });
            const page = await browser.newPage();
            const url =
                "https://www.nasa.gov/";

            await page.goto(url, { waitUntil: "networkidle2" });

            const dadosData = await page.evaluate(() => {
                const container = document.querySelector("main");
                return container ? container.innerText : "Conteúdo não encontrado";
            });

            const result = await pool.query(
                "INSERT INTO scrapped_data (type, data) VALUES ($1, $2) RETURNING *",
                ["dados", dadosData]
            );

            res.json({
                data: {
                    id: result.rows[0].id,
                    type: "dados",
                    content: dadosData,
                },
                message: "Dados salvos com sucesso",
            });
        } catch (error) {
            console.error("Erro ao buscar DADOS:", error);
            res.status(500).json({ error: "Erro ao buscar dados de DADOS" });
        } finally {
            if (browser) await browser.close();
        }
    }
}