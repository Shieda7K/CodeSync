import 'package:flutter/material.dart';
import '../models/nota_fiscal.dart';

class ConferenciaProvider with ChangeNotifier {
  NotaFiscal? _notaAtual;

  NotaFiscal? get notaAtual => _notaAtual;

  void carregarNotaDemo() {
    _notaAtual = NotaFiscal(
      numero: "12345",
      fornecedor: "Distribuidora Sora Ltda",
      itens: [
        ItemNota(
          codigoBarras: "7894650938621",
          nomeProduto: "Glade Spray",
          qtdEsperada: 10,
        ),
        ItemNota(
          codigoBarras: "9788573516975",
          nomeProduto: "Manga One Piece",
          qtdEsperada: 5,
        ),
      ],
    );
    notifyListeners();
  }

  String processarLeitura(String codigoLido) {
    if (_notaAtual == null) return "Erro: Nenhuma nota selecionada";

    try {
      var item = _notaAtual!.itens.firstWhere(
        (p) => p.codigoBarras == codigoLido,
      );

      if (item.qtdConferida < item.qtdEsperada) {
        item.qtdConferida++;
        notifyListeners();
        return "SUCESSO";
      } else {
        return "EXCESSO: Item já conferido!";
      }
    } catch (e) {
      return "ERRO: Produto não pertence a esta nota!";
    }
  }
}
