import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'scanner_page.dart';
import '../providers/conferencia_provider.dart';

class ConferenciaScreen extends StatelessWidget {
  const ConferenciaScreen({super.key});
  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<ConferenciaProvider>(context);
    final nota = provider.notaAtual;

    if (nota == null) {
      return Scaffold(
        body: Center(
          child: ElevatedButton(
            onPressed: () => provider.carregarNotaDemo(),
            child: Text("Carregar Nota Teste"),
          ),
        ),
      );
    }

    return Scaffold(
      appBar: AppBar(title: Text("NF: ${nota.numero}")),
      body: Column(
        children: [
          Padding(
            padding: EdgeInsets.all(16),
            child: Text("Fornecedor: ${nota.fornecedor}"),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: nota.itens.length,
              itemBuilder: (ctx, i) {
                final item = nota.itens[i];
                // Muda a cor se estiver completo
                final cor =
                    item.estaCompleto ? Colors.green[100] : Colors.white;

                return Card(
                  color: cor,
                  child: ListTile(
                    title: Text(item.nomeProduto),
                    subtitle: Text("Cód: ${item.codigoBarras}"),
                    trailing: Text(
                      "${item.qtdConferida} / ${item.qtdEsperada}",
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.large(
        child: Icon(Icons.qr_code_scanner),
        onPressed: () {
          Navigator.push(
            context,
            MaterialPageRoute(builder: (_) => ScannerPage()),
          );
        },
      ),
    );
  }
}
