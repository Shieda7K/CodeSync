class ItemNota {
  final String codigoBarras;
  final String nomeProduto;
  final int qtdEsperada;
  int qtdConferida; 

  ItemNota({
    required this.codigoBarras,
    required this.nomeProduto,
    required this.qtdEsperada,
    this.qtdConferida = 0,
  });

  bool get estaCompleto => qtdConferida >= qtdEsperada;
}

class NotaFiscal {
  final String numero;
  final String fornecedor;
  final List<ItemNota> itens;

  NotaFiscal({
    required this.numero,
    required this.fornecedor,
    required this.itens,
  });
}
