import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';

// Importação do seu cliente gerado
import { PrismaClient } from './generated/prisma/index.js';

// --- TESTE DE AMBIENTE ---
// Se isso imprimir 'undefined', o problema está no local do seu arquivo .env
console.log("DEBUG: Tentando conectar em ->", process.env.DATABASE_URL);

/**
 * CONFIGURAÇÃO PRISMA 7 (Manual e Obrigatória para pastas customizadas)
 * O segredo está em usar 'datasource' (singular) e passar a URL explicitamente.
 */
const prisma = new PrismaClient();

const app = express();
app.use(cors());
app.use(express.json());

// --- INJEÇÃO DE DEPENDÊNCIA (Padrão ProdSync) ---
import { UsuarioRepository } from './repositories/UsuarioRepository.js';
import { AuthService } from './services/AuthService.js';
import { createAuthRoutes } from './routes/authRoute.js';
import NotaFiscalRepository from './repositories/NotaFiscalRepository.js';
import NotaFiscalService from './services/NotaFiscalService.js';
import NotaFiscalController from './controllers/NotaFiscalController.js';
import { createNotaFiscalRoutes } from './routes/notaFiscalRoute.js';

const usuarioRepo = new UsuarioRepository(prisma);
const authService = new AuthService(usuarioRepo);
const notaFiscalRepo = new NotaFiscalRepository(prisma);
const notaFiscalService = new NotaFiscalService(notaFiscalRepo, usuarioRepo);
const notaFiscalController = new NotaFiscalController(notaFiscalService);

app.use('/auth', createAuthRoutes({ authService }));
app.use('/notas', createNotaFiscalRoutes({ notaFiscalController, prisma }));

// Health Check
app.get("/ping", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, msg: "Codesync: Banco de Dados Conectado!" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
});


