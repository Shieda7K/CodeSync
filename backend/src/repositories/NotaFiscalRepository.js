class NotaFiscalRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findById(id) {
    return await this.prisma.notaFiscal.findUnique({
      where: { id: Number(id) },
      include: { itens: true },
    });
  }

  async findByNumero(numero) {
    return await this.prisma.notaFiscal.findUnique({
      where: { numero },
      include: { itens: true },
    });
  }

  async findAllPorUser(userId) {
    return await this.prisma.notaFiscal.findMany({
      where: { userId },
      include: { itens: true },
      orderBy: { data_emissao: 'desc' },
    });
  }

  async findAllPorStatus(status) {
    return await this.prisma.notaFiscal.findMany({
      where: { status },
      include: { itens: true },
      orderBy: { data_emissao: 'desc' },
    });
  }

  async updateStatus(id, status) {
    return await this.prisma.notaFiscal.update({
      where: { id: Number(id) },
      data: { status },
    });
  }

  async updateItemConferido(notaId, ean, quantidade) {
    return await this.prisma.itemNota.updateMany({
      where: { notaId: Number(notaId), ean },
      data: { qtd_conferida: quantidade },
    });
  }

  async upsertNotaFiscal(numero, userId, dados) {
    return await this.prisma.notaFiscal.upsert({
      where: { numero },
      create: {
        numero,
        fornecedor: dados.fornecedor,
        transportadora: dados.transportadora,
        data_emissao: dados.data_emissao,
        status: 'PENDENTE',
        userId,
      },
      update: {
        fornecedor: dados.fornecedor,
        transportadora: dados.transportadora,
        data_emissao: dados.data_emissao,
      },
    });
  }

  async syncItens(notaId, itens) {
    // Remove itens antigos e cria os novos da sincronizacao
    await this.prisma.itemNota.deleteMany({ where: { notaId } });

    const criaItem = itens.map((item) => ({
      notaId,
      ean: item.ean,
      nome: item.nome,
      qtd_esperada: item.qtd_esperada,
      qtd_conferida: 0,
    }));

    return await this.prisma.itemNota.createMany({ data: criaItem });
  }
}

export default NotaFiscalRepository;
