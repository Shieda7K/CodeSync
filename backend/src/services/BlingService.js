const BLING_API_BASE = 'https://api.bling.com.br/Api/v3'; // CORREÇÃO 1: URL Base oficial da V3

class BlingService {
  constructor() {}

  async _request(endpoint, accessToken) {
    const url = `${BLING_API_BASE}${endpoint}`;
    const res = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${accessToken}`, // Requer o Access Token do OAuth2
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Bling API error (${res.status}): ${body}`);
    }

    return res.json();
  }

/**
   * Lista notas fiscais de entrada (compras) ativas.
   */
async listarNotasFiscaisEntrada(accessToken) {
    // Trocamos '/nfe?tipo=1' por '/pedidos/compras'
    const data = await this._request('/pedidos/compras', accessToken);
    
    // Vamos manter o espião para ver o formato novo que vai chegar!
    console.log("======================================");
    console.log("📦 RESPOSTA BRUTA (PEDIDOS DE COMPRA):");
    console.log(JSON.stringify(data, null, 2));
    console.log("======================================");

    return data?.data ?? [];
  }

/**
   * Busca os detalhes completos pelo ID.
   */
  async buscarNotaFiscalDetalhada(id, accessToken) {
    // CORREÇÃO: Tem que buscar o detalhe do PEDIDO, e não da NFe!
    return this._request(`/pedidos/compras/${id}`, accessToken);
  }
/**
   * Busca os detalhes completos pelo ID.
   */
  async buscarNotaFiscalDetalhada(id, accessToken) {
    // CORREÇÃO: Tem que buscar o detalhe do PEDIDO, e não da NFe!
    return this._request(`/pedidos/compras/${id}`, accessToken);
  }

  /**
   * Converte a resposta detalhada do Bling para o formato da aplicacao.
   */
  parseNotaFiscal(detalhe) {
    const nf = detalhe.data ?? detalhe;

    const fornecedorNome =
      nf.contato?.nome ?? nf.fornecedor?.nome ?? nf.fornecedor?.nomeFantasia ?? 'Fornecedor não informado';

    const transportadoraNome =
      nf.transporte?.transportador?.nome ?? nf.transportador?.nome ?? '';

    const itens = (nf.itens ?? []).map((item) => {
      // Vamos espionar como o Bling mandou esse item específico
      console.log("🔍 ITEM BRUTO DO BLING:", item);

      const produto = item.produto ?? {};
      const codigo = produto.codigo ?? item.codigo ?? 'SEM-SKU';
      const nome = produto.descricao ?? item.descricao ?? 'Produto sem nome';
      
      // O Pulo do Gato: Busca a qtd em vários campos possíveis e força a conversão para Inteiro
      const qtdRaw = item.quantidade ?? item.qtde ?? produto.quantidade ?? 0;
      let qtdEsperada = Math.floor(Number(qtdRaw));

      // Trava de segurança: Se o Bling bugar e mandar vazio, o WMS exige pelo menos 1
      if (isNaN(qtdEsperada) || qtdEsperada === 0) {
          qtdEsperada = 1; 
      }

      return {
        ean: codigo.trim(),
        nome: nome,
        qtd_esperada: qtdEsperada,
      };
    });

    return {
      numero: nf.numero?.toString() ?? '000',
      fornecedor: fornecedorNome,
      transportadora: transportadoraNome,
      data_emissao: nf.data ? new Date(nf.data) : new Date(),
      itens,
    };
  }
}

export default new BlingService();