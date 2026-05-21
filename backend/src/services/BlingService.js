const BLING_API_BASE = 'https://api.bling.com.br/Api/v3'; // CORREÇÃO 1: URL Base oficial da V3

class BlingService {
  constructor() {}

  /**
   * Pede uma chave nova para o Bling usando o Refresh Token de longa duração.
   */
  async renovarToken(refreshToken) {
    // Suas credenciais fixas do aplicativo
    const clientId = "d4bd8ed449547af48e35ce94cf7569ad02c571cb"; 
    const clientSecret = "32142b96abaffae769aff389198093fdb1fe6523d6d3eace67def84278f0";
    const credenciaisBase64 = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    const response = await fetch('https://www.bling.com.br/Api/v3/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${credenciaisBase64}`,
        'Accept': '1.0'
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`Falha ao renovar token no Bling: ${JSON.stringify(data)}`);
    }

    return data; // Devolve { access_token, refresh_token, expires_in }
  }

  async _request(endpoint, accessToken, method = 'GET', body = null) {
    const url = `${BLING_API_BASE}${endpoint}`;
    
    const options = {
      method: method,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
    };

    // Se houver dados para enviar (POST/PUT), anexa ao corpo da requisição
    if (body) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(url, options);

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Bling API error (${res.status}): ${errorText}`);
    }

    // Algumas rotas (como de atualização) não retornam JSON, apenas o status de sucesso
    if (res.status === 204) return null;

    return res.json();
  }

  /**
   * Busca o ID interno do produto no Bling usando o código de barras (EAN/SKU).
   */
  async buscarIdProdutoPorCodigo(codigo, accessToken) {
    const response = await this._request(`/produtos?codigo=${codigo}`, accessToken);
    
    if (response?.data && response.data.length > 0) {
      return response.data[0].id; // Retorna o ID interno necessário para o estoque
    }
    throw new Error(`Produto com código ${codigo} não encontrado no Bling.`);
  }

  /**
   * Busca o ID do primeiro depósito cadastrado no Bling (Geralmente o "Depósito Geral").
   */
  async buscarIdDepositoPadrao(accessToken) {
    const response = await this._request('/depositos', accessToken);
    
    if (response?.data && response.data.length > 0) {
      return response.data[0].id;
    }
    throw new Error("Nenhum depósito foi encontrado na sua conta do Bling.");
  }

  /**
   * Lança a movimentação de estoque de um produto no Bling vinculada a um depósito.
   */
  async adicionarEstoqueProduto(produtoId, quantidade, accessToken, depositoId) {
    const payload = {
      produto: { id: produtoId },
      deposito: { id: depositoId }, // 👇 AGORA O BLING SABE ONDE GUARDAR!
      operacao: "E", 
      quantidade: quantidade,
      observacoes: "Conferido e validado via aplicativo ProdSync WMS"
    };
    
    return this._request('/estoques', accessToken, 'POST', payload);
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