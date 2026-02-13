import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:provider/provider.dart';
import 'package:vibration/vibration.dart';
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  final MobileScannerController controller = MobileScannerController();
  bool _bloqueado = false;

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  void _onDetect(BarcodeCapture capture) async {
    if (_bloqueado) return;

    final List<Barcode> barcodes = capture.barcodes;
    if (barcodes.isEmpty) return;
    final codigo = barcodes.first.rawValue;
    if (codigo == null) return;

    setState(() => _bloqueado = true);

    if (await Vibration.hasVibrator() ?? false) {
      Vibration.vibrate(duration: 100);
    }

    if (!mounted) return;
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    final item = provider.validarProduto(codigo);

    if (item != null) {
      await _mostrarPopupQuantidade(context, provider, item);
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
            content: Text("ERRO: Produto não pertence a esta nota!"),
            backgroundColor: Colors.red),
      );
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) setState(() => _bloqueado = false);
    }
  }

  Future<void> _mostrarPopupQuantidade(
      BuildContext context, ConferenciaProvider provider, ItemNota item) async {
    final qtdController = TextEditingController(text: "1");

    await showDialog(
      context: context,
      barrierDismissible: false,
      builder: (ctx) {
        return AlertDialog(
          title: Text(item.nomeProduto),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text("Qtd Esperada: ${item.qtdEsperada}"),
              Text("Já Conferido: ${item.qtdConferida}"),
              const SizedBox(height: 10),
              TextField(
                controller: qtdController,
                keyboardType: TextInputType.number,
                autofocus: true,
                decoration: const InputDecoration(
                    labelText: "Qtd Encontrada", border: OutlineInputBorder()),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () {
                Navigator.pop(ctx);
              },
              child:
                  const Text("CANCELAR", style: TextStyle(color: Colors.red)),
            ),
            ElevatedButton(
              onPressed: () {
                int? qtd = int.tryParse(qtdController.text);
                if (qtd != null && qtd > 0) {
                  provider.adicionarQuantidade(item.codigoBarras, qtd);
                  Navigator.pop(ctx);

                  if (provider.notaSelecionada!.completa) {
                    _avisoConclusao();
                  }
                }
              },
              child: const Text("CONFIRMAR"),
            ),
          ],
        );
      },
    );

    if (mounted) setState(() => _bloqueado = false);
  }

  void _avisoConclusao() {
    showDialog(
        context: context,
        builder: (ctx) => AlertDialog(
              title: const Text("Conferência Concluída!"),
              content: const Text(
                  "Todos os itens foram verificados. Volte para a tela anterior para finalizar."),
              actions: [
                TextButton(
                    onPressed: () {
                      Navigator.pop(ctx);
                      Navigator.pop(context);
                    },
                    child: const Text("OK"))
              ],
            ));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Ler Código de Barras")),
      body: MobileScanner(
        controller: controller,
        onDetect: _onDetect,
      ),
    );
  }
}
