import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';
import 'scanner_page.dart';

class ConferenciaScreen extends StatelessWidget {
  const ConferenciaScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<ConferenciaProvider>(context);
    final nota = provider.notaSelecionada;

    if (nota == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return Scaffold(
      appBar: AppBar(title: Text("Conferência NF ${nota.numero}")),
      body: Column(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            color: Colors.grey[100],
            width: double.infinity,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text("Fornecedor: ${nota.fornecedor}",
                    style: const TextStyle(fontWeight: FontWeight.bold)),
                Text("Transportadora: ${nota.transportadora}"),
                const SizedBox(height: 5),
                LinearProgressIndicator(
                  value: nota.totalItens == 0
                      ? 0
                      : nota.itensConferidos / nota.totalItens,
                  backgroundColor: Colors.grey[300],
                  valueColor: AlwaysStoppedAnimation<Color>(
                      nota.completa ? Colors.green : Colors.blue),
                ),
                Text(
                    "Progresso: ${nota.itensConferidos} / ${nota.totalItens} itens"),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: nota.itens.length,
              itemBuilder: (ctx, i) {
                final item = nota.itens[i];
                return Card(
                  color: item.estaCompleto ? Colors.green[50] : Colors.white,
                  margin:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  child: ListTile(
                    title: Text(item.nomeProduto,
                        style: TextStyle(
                            decoration: item.estaCompleto
                                ? TextDecoration.lineThrough
                                : null)),
                    subtitle: Text("SKU: ${item.codigoBarras}"),
                    trailing: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color:
                            item.estaCompleto ? Colors.green : Colors.grey[300],
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        "${item.qtdConferida} / ${item.qtdEsperada}",
                        style: TextStyle(
                            fontWeight: FontWeight.bold,
                            color: item.estaCompleto
                                ? Colors.white
                                : Colors.black),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: SizedBox(
              width: double.infinity,
              height: 50,
              child: nota.completa
                  ? ElevatedButton.icon(
                      style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.green),
                      icon: const Icon(Icons.check, color: Colors.white),
                      label: const Text("FINALIZAR E ATUALIZAR ESTOQUE",
                          style: TextStyle(color: Colors.white)),
                      onPressed: () {
                        mostrarAlerta(context, provider);
                      },
                    )
                  : ElevatedButton.icon(
                      icon: const Icon(Icons.qr_code_scanner),
                      label: const Text("ESCANEAR PRODUTOS"),
                      onPressed: () {
                        Navigator.push(
                            context,
                            MaterialPageRoute(
                                builder: (_) => const ScannerPage()));
                      },
                    ),
            ),
          )
        ],
      ),
    );
  }

  void mostrarAlerta(BuildContext context, ConferenciaProvider provider) {
    showDialog(
        context: context,
        builder: (ctx) => AlertDialog(
              title: const Text("Sucesso"),
              content:
                  const Text("Nota finalizada! Estoque atualizado no ERP."),
              actions: [
                TextButton(
                    onPressed: () {
                      provider.finalizarConferencia();
                      Navigator.pop(ctx);
                      Navigator.pop(context);
                    },
                    child: const Text("OK"))
              ],
            ));
  }
}
