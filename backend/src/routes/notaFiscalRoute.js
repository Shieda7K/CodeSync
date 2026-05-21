import { Router } from 'express';

/**
 * Factory Function para as rotas de Nota Fiscal.
 * Agora ela recebe o 'prisma' do server.js por Injeção de Dependência!
 */
export function createNotaFiscalRoutes({ notaFiscalController, prisma }) {
  const router = Router();

  // ROTA: Receber o código do Bling, trocar pelo token e salvar no COFRE (Prisma)
  router.get('/callback', async (req, res) => {
    try {
      const { code, state } = req.query; 

      if (!code) {
        return res.status(400).send("Código de autorização não fornecido pelo Bling.");
      }

      // Suas credenciais já inseridas
      const clientId = "d4bd8ed449547af48e35ce94cf7569ad02c571cb"; 
      const clientSecret = "32142b96abaffae769aff389198093fdb1fe6523d6d3eace67def84278f0";
      const credenciaisBase64 = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

      // Pede o Access Token e o Refresh Token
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
        console.error("❌ Erro na bilheteria do Bling:", data);
        return res.status(400).json(data);
      }

      const tempoVidaSegundos = data.expires_in ?? 21600; 
      const dataExpiracao = new Date(Date.now() + tempoVidaSegundos * 1000);

      // Usaremos o Admin padrão (ID 1)
      const userIdIdentificado = state ? parseInt(state) : 1;

      // 💾 SALVANDO AUTOMATICAMENTE USANDO O PRISMA INJETADO
      await prisma.user.update({
        where: { id: userIdIdentificado },
        data: {
          blingAccessToken: data.access_token,
          blingRefreshToken: data.refresh_token,
          blingTokenExpires: dataExpiracao
        }
      });

      console.log(`✅ TOKENS DO USUÁRIO ${userIdIdentificado} FORAM GUARDADOS NO COFRE DO PRISMA!`);

      res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
          <h1 style="color: #2e7d32;">✅ Autenticação Concluída!</h1>
          <p>A integração entre o <b>ProdSync</b> e o <b>Bling ERP</b> está ativada com sucesso.</p>
          <p>As chaves foram guardadas de forma segura no banco de dados.</p>
          <p>Você já pode fechar esta janela e voltar ao aplicativo móvel.</p>
        </div>
      `);

    } catch (error) {
      console.error("Erro interno ao processar o fluxo OAuth2:", error);
      res.status(500).send("Erro interno ao salvar credenciais.");
    }
  });

  // ROTA: Listar Notas (GET /notas ou GET /notas?status=pendente)
  router.get('/', (req, res) => notaFiscalController.listar(req, res));

  // ROTA: Sincronizar notas do Bling (POST /notas/sincronizar)
  router.post('/sincronizar', (req, res) =>
    notaFiscalController.sincronizarBling(req, res)
  );

  // ROTA: Salvar Conferência (POST /notas/:id/conferencia)
  router.post('/:id/conferencia', (req, res) =>
    notaFiscalController.salvarConferencia(req, res)
  );

  return router;
}