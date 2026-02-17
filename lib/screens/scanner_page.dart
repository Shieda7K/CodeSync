import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:mobile_scanner/mobile_scanner.dart'; // Biblioteca para controle da câmera e leitura de códigos.
import 'package:provider/provider.dart';
import 'package:vibration/vibration.dart'; // Fornece feedback tátil (vibrar) ao bipar.
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  // Controlador da câmera: configurado para não processar códigos duplicados instantaneamente.
  final MobileScannerController controller = MobileScannerController(
    detectionSpeed: DetectionSpeed.noDuplicates,
  );

  // Variável de controle para evitar que o app processe vários bips ao mesmo tempo.
  bool _bloqueado = false;

  @override
  void dispose() {
    controller.dispose(); // Libera os recursos da câmera ao fechar a tela.
    super.dispose();
  }

  // --- LÓGICA DE DETECÇÃO ---
  void _onDetect(BarcodeCapture capture) async {
    if (_bloqueado)
      return; // Se já estiver processando um código, ignora a leitura atual.

    final List<Barcode> barcodes = capture.barcodes;
    if (barcodes.isEmpty) return;

    final codigo =
        barcodes.first.rawValue; // Pega o valor em texto do código de barras.
    if (codigo == null) return;

    setState(() =>
        _bloqueado = true); // Bloqueia novas leituras durante o processamento.

    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // Feedback tátil: vibra o celular se a configuração estiver ativa no app.
    if (provider.vibracaoAtivada) {
      if (await Vibration.hasVibrator()) {
        Vibration.vibrate(duration: 100);
      }
    }

    if (!mounted) return;

    // Valida se o código bipado pertence à Nota Fiscal selecionada.
    final item = provider.validarProduto(codigo);

    if (item != null) {
      if (provider.leituraContinua) {
        // --- MODO RÁPIDO (LEITURA CONTÍNUA) ---
        // Adiciona 1 unidade automaticamente e mostra um aviso rápido (SnackBar).
        String? erro = provider.adicionarQuantidade(item.codigoBarras, 1);

        if (erro == null) {
          ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text("+1 ${item.nomeProduto}"),
            backgroundColor: Colors.green,
            duration: const Duration(milliseconds: 800),
          ));
        } else {
          // Exibe erro caso a quantidade máxima já tenha sido atingida.
          ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(erro),
            backgroundColor: Colors.red,
            duration: const Duration(seconds: 2),
          ));
        }

        // Aguarda 1 segundo antes de liberar o scanner para o próximo bip.
        await Future.delayed(const Duration(milliseconds: 1000));
        if (mounted) setState(() => _bloqueado = false);
      } else {
        // --- MODO POPUP (CONFERÊNCIA MANUAL) ---
        await controller
            .stop(); // Pausa a câmera para o usuário digitar com calma.
        if (!mounted) return;

        await _mostrarPopupQuantidade(context, provider, item);

        await controller.start(); // Retoma a câmera após fechar o popup.
        if (mounted) setState(() => _bloqueado = false);
      }
    } else {
      // ERRO: O produto bipado não consta na nota.
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Produto não pertence à nota!"),
          backgroundColor: Colors.red,
        ),
      );
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) setState(() => _bloqueado = false);
    }
  }

  // --- POPUP DE QUANTIDADE ---
  Future<void> _mostrarPopupQuantidade(
      BuildContext context, ConferenciaProvider provider, ItemNota item) async {
    final qtdController = TextEditingController(text: "1");

    await showDialog(
      context: context,
      barrierDismissible:
          false, // Impede fechar ao clicar fora, forçando a ação nos botões.
      builder: (ctx) {
        return AlertDialog(
          title: Text(item.nomeProduto),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                  "Esperado: ${item.qtdEsperada} | Lido: ${item.qtdConferida}"),
              const SizedBox(height: 10),
              TextField(
                controller: qtdController,
                keyboardType: TextInputType.number, // Abre o teclado numérico.
                autofocus: true,
                // Sanitização: impede a entrada de qualquer caractere que não seja número.
                inputFormatters: [FilteringTextInputFormatter.digitsOnly],
                decoration: const InputDecoration(
                  labelText: "Quantidade",
                  border: OutlineInputBorder(),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(ctx),
              child:
                  const Text("CANCELAR", style: TextStyle(color: Colors.red)),
            ),
            ElevatedButton(
              onPressed: () {
                int? qtd = int.tryParse(qtdController.text);
                if (qtd != null && qtd > 0) {
                  // Tenta adicionar a quantidade e valida contra o limite da nota.
                  String? erro =
                      provider.adicionarQuantidade(item.codigoBarras, qtd);
                  if (erro == null) {
                    Navigator.pop(ctx);
                  } else {
                    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                        content: Text(erro), backgroundColor: Colors.red));
                  }
                }
              },
              child: const Text("CONFIRMAR"),
            ),
          ],
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<ConferenciaProvider>(context);

    return Scaffold(
      appBar: AppBar(title: const Text("Ler Código de Barras")),
      body: Stack(
        children: [
          // Camada de fundo: o preview da câmera.
          MobileScanner(
            controller: controller,
            onDetect: _onDetect,
          ),

          // Camada superior: Rodapé com controles de lanterna, modo e câmera.
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: Container(
              color: Colors.black.withValues(
                  alpha: 0.6), // Fundo translúcido para visibilidade.
              padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 10),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  // Texto informativo sobre o modo de operação atual.
                  Text(
                    provider.leituraContinua
                        ? "Modo: RÁPIDO (+1)"
                        : "Modo: CONFERÊNCIA (Qtd)",
                    style: TextStyle(
                      color: provider.leituraContinua
                          ? Colors.greenAccent
                          : Colors.white,
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 15),

                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      // --- BOTÃO LANTERNA ---
                      ValueListenableBuilder(
                        valueListenable: controller,
                        builder: (context, state, child) {
                          final isFlashOn = state.torchState == TorchState.on;
                          return IconButton.filled(
                            tooltip: "Lanterna",
                            style: IconButton.styleFrom(
                                backgroundColor: isFlashOn
                                    ? Colors.yellow
                                    : Colors.grey[800]),
                            icon: Icon(
                              isFlashOn ? Icons.flash_on : Icons.flash_off,
                              color: isFlashOn ? Colors.black : Colors.white,
                              size: 28,
                            ),
                            onPressed: () => controller.toggleTorch(),
                          );
                        },
                      ),

                      // --- BOTÃO ALTERNAR MODO (CONTÍNUO VS POPUP) ---
                      IconButton.filled(
                        tooltip: "Alternar Modo de Leitura",
                        style: IconButton.styleFrom(
                          backgroundColor: provider.leituraContinua
                              ? Colors.green
                              : Colors.grey[800],
                        ),
                        icon: Icon(
                          provider.leituraContinua
                              ? Icons.autorenew
                              : Icons.playlist_add_check,
                          color: Colors.white,
                          size: 32,
                        ),
                        onPressed: () {
                          provider
                              .toggleLeituraContinua(!provider.leituraContinua);
                        },
                      ),

                      // --- BOTÃO INVERTER CÂMERA ---
                      ValueListenableBuilder(
                        valueListenable: controller,
                        builder: (context, state, child) {
                          final isFront =
                              state.cameraDirection == CameraFacing.front;
                          return IconButton.filled(
                            tooltip: "Trocar Câmera",
                            style: IconButton.styleFrom(
                                backgroundColor: Colors.grey[800]),
                            icon: Icon(
                              isFront ? Icons.camera_front : Icons.camera_rear,
                              color: Colors.white,
                              size: 28,
                            ),
                            onPressed: () => controller.switchCamera(),
                          );
                        },
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
