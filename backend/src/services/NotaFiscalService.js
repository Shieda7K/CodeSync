import BlingService from './BlingService.js';
import { PrismaClient } from '../generated/prisma/index.js';
const prisma = new PrismaClient();

class NotaFiscalService {
  constructor(notaFiscalRepo, usuarioRepo) {
    this.notaFiscalRepo = notaFiscalRepo;
    this.usuarioRepo = usuarioRepo;
  }

  /**
   * Lista notas fiscais, opcionalmente filtrando por status.
   */
  async listar(status) {
    if (status) {
      // Normalize para uppercase (enum do Prisma)
      return await this.notaFiscalRepo.findAllPorStatus(status.toUpperCase());
    }
    return [];
  }

  /**
   * Sincroniza notas fiscais do Bling usando o Token armazenado no banco.
   * Contém renovação automática em caso de expiração (Regra das 6 horas).
   */
  async sincronizarNotasBling(userId) {
    const usuario = await this.usuarioRepo.findById(userId);
    if (!usuario) throw new Error('Usuario nao encontrado');

    let accessToken = usuario.blingAccessToken;
    const refreshToken = usuario.blingRefreshToken;
    
    if (!accessToken) {
      throw new Error('Integração com o Bling não autorizada. Acesse o painel web para gerar a primeira chave.');
    }

    let listaResumo = [];

    // --- MÓDULO INTERCEPTADOR (A MÁGICA DA AUTOMAÇÃO) ---
    try {
      // Tenta buscar normalmente com a chave que está na gaveta
      listaResumo = await BlingService.listarNotasFiscaisEntrada(accessToken);
    } catch (error) {
      // Se o erro contiver '401', significa que bateram as 6 horas de limite da chave
      if (error.message.includes('401') && refreshToken) {
        console.log("🔄 Chave de 6 horas do Bling expirou! Iniciando renovação silenciosa...");
        
        try {
          // 1. Pede chaves novas usando o Refresh Token
          const novosTokens = await BlingService.renovarToken(refreshToken);
          
          const tempoVidaSegundos = novosTokens.expires_in ?? 21600; 
          const dataExpiracao = new Date(Date.now() + tempoVidaSegundos * 1000);

          // 2. Atualiza a gaveta no banco de dados para a próxima vez
          await prisma.user.update({
            where: { id: usuario.id },
            data: {
              blingAccessToken: novosTokens.access_token,
              blingRefreshToken: novosTokens.refresh_token,
              blingTokenExpires: dataExpiracao
            }
          });

          // 3. Atualiza a variável na memória e tenta buscar a lista de notas de novo
          accessToken = novosTokens.access_token;
          listaResumo = await BlingService.listarNotasFiscaisEntrada(accessToken);
          console.log("✅ Renovação silenciosa concluída! Retomando sincronização...");
          
        } catch (renovacaoErro) {
          throw new Error('Sua sessão do Bling expirou permanentemente. Por favor, autorize o aplicativo novamente.');
        }
      } else {
        // Se o erro não for de token vencido (ex: erro de internet), apenas repassa o erro
        throw error;
      }
    }
    // --- FIM DO MÓDULO INTERCEPTADOR ---

    const notasSincronizadas = [];

    // Daqui para baixo o código continua igual, salvando os itens com a chave garantida
    for (const resumo of listaResumo) {
      try {
        const detalhe = await BlingService.buscarNotaFiscalDetalhada(resumo.id, accessToken);
        const parsed = BlingService.parseNotaFiscal(detalhe);

        const savedNota = await this.notaFiscalRepo.upsertNotaFiscal(
          parsed.numero,
          usuario.id,
          {
            fornecedor: parsed.fornecedor,
            transportadora: parsed.transportadora,
            data_emissao: parsed.data_emissao,
          }
        );

        await this.notaFiscalRepo.syncItens(savedNota.id, parsed.itens);
        notasSincronizadas.push(savedNota.numero);
      } catch (err) {
        console.error(`Erro ao sincronizar NF ${resumo.numero ?? 'Desconhecido'}: ${err.message}`);
      }
    }

    return {
      message: `${notasSincronizadas.length} nota(s) fiscal(is) sincronizada(s)`,
      notas: notasSincronizadas,
    };
  }

  /**
   * Processa a conferencia de uma nota fiscal e atualiza o estoque no Bling.
   */
  async processarConferencia(id, status, itens) {
    const nota = await this.notaFiscalRepo.findById(id);

    if (!nota) throw new Error('Nota Fiscal nao encontrada');
    if (nota.status === 'CONCLUIDO') throw new Error('Esta nota já foi finalizada');

    const usuario = await this.usuarioRepo.findById(nota.userId);
    const accessToken = usuario.blingAccessToken;

    // 👇 BUSCAMOS O DEPÓSITO UMA ÚNICA VEZ ANTES DE COMEÇAR O LOOP 👇
    let depositoId = null;
    if (accessToken) {
       depositoId = await BlingService.buscarIdDepositoPadrao(accessToken);
    }

    // 1. Atualizamos as quantidades conferidas no banco local
    for (const item of itens) {
      await this.notaFiscalRepo.updateItemConferido(
        id,
        item.codigo,
        item.qtd_conferida
      );

      // 2. Tenta enviar a atualização de estoque para o ERP Bling
      if (item.qtd_conferida > 0 && accessToken && depositoId) {
        const produtoId = await BlingService.buscarIdProdutoPorCodigo(item.codigo, accessToken);
        // Passamos o depositoId no final da linha!
        await BlingService.adicionarEstoqueProduto(produtoId, item.qtd_conferida, accessToken, depositoId);
        console.log(`✅ Estoque guardado no depósito ${depositoId} para o EAN: ${item.codigo}`);
      }
    }

    // 3. Só muda o status para CONCLUÍDO se tudo acima deu certo
    await this.notaFiscalRepo.updateStatus(id, status.toUpperCase());

    return { message: 'Conferencia processada e estoque atualizado no ERP com sucesso' };
  }

  /**
   * Alias para compatibilidade com o controller existente.
   */
  async salvarConferencia(id, status, itens) {
    return this.processarConferencia(id, status, itens);
  }
}

export default NotaFiscalService;
