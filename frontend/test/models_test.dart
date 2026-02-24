import 'package:flutter_test/flutter_test.dart';
import 'package:wms_app/models/nota_fiscal.dart'; // Ajuste o import conforme o nome do seu projeto

void main() {
  group('ItemNota Testes', () {
    test('Deve iniciar com quantidade conferida igual a zero', () {
      final item = ItemNota(
        codigoBarras: '123',
        nomeProduto: 'Teste',
        qtdEsperada: 10,
      );

      expect(item.qtdConferida, 0);
      expect(item.estaCompleto, false);
    });

    test('Deve retornar verdadeiro quando a quantidade for atingida', () {
      final item = ItemNota(
        codigoBarras: '123',
        nomeProduto: 'Teste',
        qtdEsperada: 2,
      );

      item.qtdConferida = 2; // Simulando a conferência

      expect(item.estaCompleto, true);
    });
  });
}
