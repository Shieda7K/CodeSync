import { Router } from 'express';

/**
 * Factory Function para as rotas de Nota Fiscal.
 * Recebe o controller como dependência (Injeção de Dependência).
 */
export function createNotaFiscalRoutes({ notaFiscalController }) {
  const router = Router();


  // ROTA: Receber o código e trocar pelo Access Token
  router.get('/callback', async (req, res) => {
    try {
      const { code } = req.query;

      if (!code) {
        return res.status(400).send("Nenhum código recebido.");
      }

      console.log("✅ 1. TICKET CAPTURADO:", code);

      // Coloque suas credenciais do app Bling aqui
      const clientId = "d4bd8ed449547af48e35ce94cf7569ad02c571cb"; 
      const clientSecret = "32142b96abaffae769aff389198093fdb1fe6523d6d3eace67def84278f0";

      // O Bling exige que as credenciais sejam criptografadas em Base64
      const credenciaisBase64 = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

      // Fazendo a troca do Ticket pela Chave (Access Token)
      const response = await fetch('https://www.bling.com.br/Api/v3/oauth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${credenciaisBase64}`,
          'Accept': '1.0'
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code: code
        })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("❌ ERRO NA TROCA:", data);
        return res.status(400).json(data);
      }

      console.log("==========================================");
      console.log("🎟️ ACCESS TOKEN REAL (COLE ISSO NO APP):");
      console.log(data.access_token);
      console.log("==========================================");
      
      res.send(`
        <h1>Tudo Certo!</h1>
        <p>Volte para o VS Code. O seu Access Token real foi impresso no terminal!</p>
      `);

    } catch (error) {
      console.error("Erro interno:", error);
      res.status(500).send("Erro ao processar o token.");
    }
  });

  // ROTA: Listar Notas (GET /notas ou GET /notas?status=pendente)
  router.get('/', (req, res) => notaFiscalController.listar(req, res));

  // ROTA: Sincronizar notas do Bling (POST /notas/sincronizar)
  // Deve vir ANTES de /notas/:id para não conflitar com parametro
  router.post('/sincronizar', (req, res) =>
    notaFiscalController.sincronizarBling(req, res)
  );

  // ROTA: Salvar Conferência (POST /notas/:id/conferencia)
  router.post('/:id/conferencia', (req, res) =>
    notaFiscalController.salvarConferencia(req, res)
  );

  return router;
}