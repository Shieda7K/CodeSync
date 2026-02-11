import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:provider/provider.dart';
import 'package:vibration/vibration.dart';
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart'; // Importante para usar o tipo ItemNota

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  bool _isProcessing = false;
  ItemNota? _ultimoItemLido; // <--- NOVA VARIÁVEL: Guarda o que acabamos de ler
  final MobileScannerController controller = MobileScannerController();

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  void _handleBarcode(BarcodeCapture capture) async {
    if (_isProcessing) return;

    final List<Barcode> barcodes = capture.barcodes;
    if (barcodes.isEmpty) return;
    final codigoLido = barcodes.first.rawValue;
    if (codigoLido == null) return;

    // 1. TRAVA
    setState(() {
      _isProcessing = true;
    });

    // 2. VIBRAÇÃO
    if (await Vibration.hasVibrator() ?? false) {
      Vibration.vibrate(duration: 100);
    }

    // 3. LÓGICA DE NEGÓCIO E BUSCA DO ITEM
    if (!mounted) return;
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // Processa a contagem (+1)
    final mensagem = provider.processarLeitura(codigoLido);

    // Tenta achar o item para mostrar na tela (ATUALIZAÇÃO VISUAL)
    ItemNota? itemEncontrado;
    try {
      itemEncontrado = provider.notaAtual?.itens.firstWhere(
        (i) => i.codigoBarras == codigoLido,
      );
    } catch (e) {
      itemEncontrado = null; // Produto não existe na nota
    }

    // Atualiza a tela com o item encontrado
    setState(() {
      _ultimoItemLido = itemEncontrado;
    });

    // 4. FEEDBACK (SNACKBAR)
    if (mounted) {
      ScaffoldMessenger.of(context).hideCurrentSnackBar();
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            mensagem,
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          backgroundColor: mensagem.contains("SUCESSO")
              ? Colors.green
              : Colors.red,
          duration: const Duration(milliseconds: 1000),
        ),
      );
    }

    // 5. PAUSA
    await Future.delayed(const Duration(milliseconds: 1500));

    // 6. DESTRAVA
    if (mounted) {
      setState(() {
        _isProcessing = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Leitor de Código")),
      body: Stack(
        children: [
          // A CÂMERA
          MobileScanner(controller: controller, onDetect: _handleBarcode),

          // MIRA VISUAL (Quadrado no centro)
          Center(
            child: Container(
              width: 300,
              height: 150,
              decoration: BoxDecoration(
                border: Border.all(
                  color: _isProcessing ? Colors.green : Colors.white,
                  width: 4,
                ),
                borderRadius: BorderRadius.circular(10),
              ),
            ),
          ),

          // --- NOVO: PLACAR DO PRODUTO (NO TOPO) ---
          if (_ultimoItemLido != null)
            Positioned(
              top: 20,
              left: 20,
              right: 20,
              child: Card(
                color: Colors.white.withOpacity(0.9), // Levemente transparente
                elevation: 8,
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    children: [
                      Text(
                        _ultimoItemLido!.nomeProduto,
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: Colors.black87,
                        ),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 5),
                      Text(
                        "CONTAGEM: ${_ultimoItemLido!.qtdConferida} / ${_ultimoItemLido!.qtdEsperada}",
                        style: TextStyle(
                          fontSize: 24,
                          fontWeight: FontWeight.w900,
                          // Fica verde quando completa, azul enquanto conta
                          color: _ultimoItemLido!.estaCompleto
                              ? Colors.green
                              : Colors.blue,
                        ),
                      ),
                      if (_ultimoItemLido!.estaCompleto)
                        const Text(
                          "CONCLUÍDO!",
                          style: TextStyle(
                            color: Colors.green,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),

          // AVISO "PROCESSANDO" (EMBAIXO)
          if (_isProcessing)
            Positioned(
              bottom: 80,
              left: 0,
              right: 0,
              child: Center(
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 20,
                    vertical: 10,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.black54,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: const Text(
                    "AGUARDE...",
                    style: TextStyle(
                      color: Colors.white,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
