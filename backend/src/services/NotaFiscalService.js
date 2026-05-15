import BlingService from './BlingService.js';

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
   * Sincroniza notas fiscais do Bling para um usuario.
   * Busca lista resumida, depois detalhes de cada NF, salva (upsert) no banco.
   */
  async sincronizarNotasBling(userId, apiKey) {
    const usuario = await this.usuarioRepo.findById(userId);
    if (!usuario) throw new Error('Usuario nao encontrado');

    // 1. Lista NFs de entrada do Bling
    const listaResumo = await BlingService.listarNotasFiscaisEntrada(apiKey);
    const notasSincronizadas = [];

    for (const resumo of listaResumo) {
      try {
        // 2. Busca detalhes completos (inclui itens)
        const detalhe = await BlingService.buscarNotaFiscalDetalhada(
          resumo.id,
          apiKey
        );
        const parsed = BlingService.parseNotaFiscal(detalhe);

        // 3. Upsert no banco
        const savedNota = await this.notaFiscalRepo.upsertNotaFiscal(
          parsed.numero,
          usuario.id,
          {
            fornecedor: parsed.fornecedor,
            transportadora: parsed.transportadora,
            data_emissao: parsed.data_emissao,
          }
        );

        // 4. Sincroniza itens
        await this.notaFiscalRepo.syncItens(savedNota.id, parsed.itens);

        notasSincronizadas.push(savedNota.numero);
      } catch (err) {
        console.error(`Erro ao sincronizar NF ${resumo.numero}: ${err.message}`);
      }
    }

    return {
      message: `${notasSincronizadas.length} nota(s) fiscal(is) sincronizada(s)`,
      notas: notasSincronizadas,
    };
  }

  /**
   * Processa a conferencia de uma nota fiscal.
   */
  async processarConferencia(id, status, itens) {
    const nota = await this.notaFiscalRepo.findById(id);

    if (!nota) throw new Error('Nota Fiscal nao encontrada');
    if (nota.status === 'CONCLUIDO') throw new Error('Esta nota já foi finalizada');

    await this.notaFiscalRepo.updateStatus(id, status);

    for (const item of itens) {
      await this.notaFiscalRepo.updateItemConferido(
        id,
        item.codigo,
        item.qtd_conferida
      );
    }

    return { message: 'Conferencia processada com sucesso' };
  }

  /**
   * Alias para compatibilidade com o controller existente.
   */
  async salvarConferencia(id, status, itens) {
    return this.processarConferencia(id, status, itens);
  }
}

export default NotaFiscalService;
