import 'dart:async'; // Para usar o Future.delayed (pausas de tempo)
import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart'; // Biblioteca da Câmera
import 'package:provider/provider.dart'; // Gerenciamento de Estado
import 'package:vibration/vibration.dart'; // Feedback Tátil
import '../providers/conferencia_provider.dart'; // Lógica de Negócio
import '../models/nota_fiscal.dart';

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  // CONFIGURAÇÃO DO CONTROLADOR DA CÂMERA
  // DetectionSpeed.noDuplicates: Evita que a câmera leia o mesmo código
  // 30 vezes por segundo. Ela espera o código sair da tela para ler de novo.
  final MobileScannerController controller = MobileScannerController(
    detectionSpeed: DetectionSpeed.noDuplicates,
  );

  // Variável de controle para impedir múltiplas leituras simultâneas
  bool _bloqueado = false;

  // Limpeza de memória: Desliga a câmera quando a tela é fechada
  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  // --- FUNÇÃO CHAMADA QUANDO UM CÓDIGO É LIDO ---
  void _onDetect(BarcodeCapture capture) async {
    // 1. Se já estamos processando, ignora novas leituras
    if (_bloqueado) return;

    final List<Barcode> barcodes = capture.barcodes;
    if (barcodes.isEmpty) return; // Se não leu nada, sai

    final codigo = barcodes.first.rawValue; // Pega o texto do código
    if (codigo == null) return;

    // 2. Trava a leitura para processar este item
    setState(() => _bloqueado = true);

    // Acessa o banco de dados (Provider) sem reconstruir a tela
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // 3. Feedback Tátil (Vibração)
    if (provider.vibracaoAtivada) {
      // Verifica se o celular tem motor de vibração
      if (await Vibration.hasVibrator()) {
        Vibration.vibrate(duration: 100); // Treme por 0.1s
      }
    }

    // Verifica se a tela ainda existe (evita erro se o usuário saiu rápido)
    if (!mounted) return;

    // 4. Verifica se o produto existe na Nota Fiscal
    final item = provider.validarProduto(codigo);

    if (item != null) {
      // --- CENÁRIO A: LEITURA RÁPIDA (Contínua) ---
      if (provider.leituraContinua) {
        provider.adicionarQuantidade(item.codigoBarras, 1);

        // Mostra mensagem verde rápida no rodapé
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text("+1 ${item.nomeProduto}"),
          backgroundColor: Colors.green,
          duration: const Duration(milliseconds: 800),
        ));

        // Espera 1 segundo antes de liberar para o próximo código
        await Future.delayed(const Duration(milliseconds: 1000));
        if (mounted) setState(() => _bloqueado = false);
      }
      // --- CENÁRIO B: LEITURA DETALHADA (Popup) ---
      else {
        await controller.stop(); // Pausa a câmera (economiza bateria)
        if (!mounted) return;

        // Abre a janelinha para digitar quantidade
        await _mostrarPopupQuantidade(context, provider, item);

        await controller.start(); // Retoma a câmera ao fechar o popup
        if (mounted) setState(() => _bloqueado = false);
      }
    } else {
      // --- ERRO: PRODUTO NÃO ENCONTRADO ---
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Produto não pertence à nota!"),
          backgroundColor: Colors.red,
        ),
      );
      // Dá 2 segundos para o usuário ler o erro antes de liberar de novo
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) setState(() => _bloqueado = false);
    }
  }

  // --- UI DO POPUP DE QUANTIDADE ---
  Future<void> _mostrarPopupQuantidade(
      BuildContext context, ConferenciaProvider provider, ItemNota item) async {
    final qtdController = TextEditingController(text: "1");

    await showDialog(
      context: context,
      barrierDismissible: false, // Obriga a clicar nos botões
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
                keyboardType: TextInputType.number,
                autofocus: true, // Já abre o teclado numérico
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
                  provider.adicionarQuantidade(item.codigoBarras, qtd);
                  Navigator.pop(ctx);
                }
              },
              child: const Text("CONFIRMAR"),
            ),
          ],
        );
      },
    );
  }

  // --- CONSTRUÇÃO DA TELA (DESIGN) ---
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("Ler Código de Barras"),
        // Removemos os botões daqui (actions)
      ),
      // STACK: Permite colocar elementos uns sobre os outros
      // Camada 1 (Fundo): Câmera
      // Camada 2 (Frente): Controles no rodapé
      body: Stack(
        children: [
          // 1. VISUALIZADOR DA CÂMERA (Ocupa a tela toda)
          MobileScanner(
            controller: controller,
            onDetect: _onDetect,
          ),

          // 2. BARRA DE CONTROLES INFERIOR
          // Positioned fixa o widget na parte de baixo (bottom: 0)
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: Container(
              // Fundo preto semitransparente (60% opacidade) para dar leitura
              color: Colors.black.withOpacity(0.6),
              padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 20),
              child: Column(
                mainAxisSize:
                    MainAxisSize.min, // Ocupa o mínimo de altura possível
                children: [
                  const Text(
                    "Aponte para o código de barras",
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                  const SizedBox(height: 20), // Espaço entre texto e botões

                  // LINHA DE BOTÕES
                  Row(
                    mainAxisAlignment:
                        MainAxisAlignment.spaceEvenly, // Espalha os botões
                    children: [
                      // --- BOTÃO DA LANTERNA (FLASH) ---
                      // ValueListenableBuilder: Só redesenha este botão quando a luz muda
                      ValueListenableBuilder(
                        valueListenable: controller,
                        builder: (context, state, child) {
                          final isFlashOn = state.torchState == TorchState.on;
                          return IconButton.filled(
                            // Se ligado: Amarelo. Se desligado: Cinza Escuro
                            style: IconButton.styleFrom(
                                backgroundColor: isFlashOn
                                    ? Colors.yellow
                                    : Colors.grey[800]),
                            icon: Icon(
                              isFlashOn ? Icons.flash_on : Icons.flash_off,
                              color: isFlashOn ? Colors.black : Colors.white,
                              size: 32,
                            ),
                            onPressed: () => controller.toggleTorch(),
                          );
                        },
                      ),

                      // --- BOTÃO DE VIRAR CÂMERA ---
                      ValueListenableBuilder(
                        valueListenable: controller,
                        builder: (context, state, child) {
                          final isFront =
                              state.cameraDirection == CameraFacing.front;
                          return IconButton.filled(
                            style: IconButton.styleFrom(
                                backgroundColor: Colors.grey[800]),
                            icon: Icon(
                              isFront ? Icons.camera_front : Icons.camera_rear,
                              color: Colors.white,
                              size: 32,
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
