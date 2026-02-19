import 'dart:async'; // Biblioteca para lidar com operações assíncronas (como delays).
import 'package:flutter/material.dart';
import 'package:flutter/services.dart'; // Para controlar o formato de entrada do teclado e vibração do sistema.
import 'package:mobile_scanner/mobile_scanner.dart'; // O motor que acessa a câmera e decodifica os códigos de barras.
import 'package:provider/provider.dart'; // Para acessar o estado global do app (ConferenciaProvider).
import 'package:vibration/vibration.dart'; // Plugin para fazer o celular vibrar.
import 'package:audioplayers/audioplayers.dart'; // Plugin para tocar sons personalizados.

import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';

// ScannerPage é um StatefulWidget porque precisa manter o estado interno do controlador da câmera
// e controlar o bloqueio de leituras repetidas (_bloqueado).
class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  // Controlador principal do MobileScanner.
  // DetectionSpeed.noDuplicates: Configuração importante que tenta evitar que o mesmo código
  // seja lido múltiplas vezes em milissegundos, o que causaria contagem errada.
  final MobileScannerController controller = MobileScannerController(
    detectionSpeed: DetectionSpeed.noDuplicates,
  );

  final AudioPlayer _audioPlayer = AudioPlayer();
  // Variável de controle ("semaforo") para impedir processamento simultâneo.
  // Quando true, ignora novos códigos detectados pela câmera.
  bool _bloqueado = false;

  @override
  void initState() {
    super.initState();
    // Configura o player para efeitos sonoros instantâneos (desliga o buffer)
    _audioPlayer.setPlayerMode(PlayerMode.lowLatency);
  }

  // Método dispose: Chamado quando a tela é fechada.
  // É crucial descartar o controller aqui para liberar a câmera para outros apps e economizar bateria.
  @override
  void dispose() {
    _audioPlayer.dispose();
    controller.dispose();
    super.dispose();
  }

  // --- FUNÇÃO DE DETECÇÃO (CORE DO SCANNER) ---
  // Chamada automaticamente toda vez que a câmera identifica um código de barras.
  void _onDetect(BarcodeCapture capture) async {
    // 1. Bloqueio de Segurança: Se já estamos processando um código, saímos imediatamente.
    if (_bloqueado) {
      return;
    }

    final List<Barcode> barcodes = capture.barcodes;
    if (barcodes.isEmpty) {
      return; // Se não capturou nada válido, sai.
    }

    final codigo =
        barcodes.first.rawValue; // Extrai o valor do código (string).
    if (codigo == null) {
      return;
    }

    // 2. Bloqueia novas leituras para processar a atual.
    setState(() => _bloqueado = true);

    // Obtém acesso ao Provider (sem 'listen', pois não precisamos reconstruir a tela aqui, apenas chamar métodos).
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // Feedback Sonoro
    // 1. SOM PRIMEIRO (Zero delay, executa instantaneamente)
    if (provider.somAtivado) {
      await _audioPlayer
          .stop(); // <-- ADICIONE ESTA LINHA (Rebobina o som para o início)
      await _audioPlayer.play(AssetSource('sounds/beep.mp3'));
    }

    // 2. Feedback Tátil: Vibra o celular se a configuração estiver ativa.
    if (provider.vibracaoAtivada) {
      if (await Vibration.hasVibrator()) {
        Vibration.vibrate(duration: 100); // Vibração curta (100ms).
      }
    }

    // Verificação de segurança: garante que a tela ainda existe antes de continuar.
    if (!mounted) {
      return;
    }

    // 4. Validação: Verifica se o código lido existe na Nota Fiscal selecionada.
    final item = provider.validarProduto(codigo);

    if (item != null) {
      // PRODUTO ENCONTRADO! Agora decidimos o que fazer com base no modo de leitura.

      // --- MODO RÁPIDO (Leitura Contínua) ---
      if (provider.leituraContinua) {
        // Tenta adicionar 1 unidade automaticamente.
        String? erro = provider.adicionarQuantidade(item.codigoBarras, 1);

        if (erro == null) {
          // SUCESSO: Item adicionado.
          ScaffoldMessenger.of(context)
              .hideCurrentSnackBar(); // Limpa mensagens antigas para não acumular.

          // --- VERIFICAÇÃO DE FINALIZAÇÃO ---
          // Verifica se, com essa adição, a nota inteira foi concluída (100%).
          if (provider.notaSelecionada != null &&
              provider.notaSelecionada!.completa) {
            // Se acabou, avisa o usuário e fecha a tela automaticamente.
            ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
              content: Text("NOTA CONCLUÍDA! Voltando..."),
              backgroundColor: Colors.blueAccent,
              duration: Duration(seconds: 2),
            ));

            // Pausa de 1.5s para o usuário ler a mensagem antes de sair.
            await Future.delayed(const Duration(milliseconds: 1500));
            if (mounted) {
              Navigator.pop(context); // Fecha a tela do scanner.
            }
          } else {
            // Nota ainda incompleta: Mostra feedback verde (+1).
            ScaffoldMessenger.of(context).showSnackBar(SnackBar(
              content: Text("+1 ${item.nomeProduto}"),
              backgroundColor: Colors.green,
              duration: const Duration(milliseconds: 800),
            ));
          }
        } else {
          // ERRO (Ex: Quantidade excedida): Mostra feedback vermelho.
          ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(erro),
            backgroundColor: Colors.red,
            duration: const Duration(seconds: 2),
          ));
        }

        // Delay forçado de 1 segundo entre leituras no modo contínuo para evitar duplicidade acidental.
        await Future.delayed(const Duration(milliseconds: 1000));
        if (mounted) {
          setState(() => _bloqueado = false);
        }
      } else {
        // --- MODO POPUP (Conferência Manual) ---
        // Pausa a câmera para economizar recursos e focar na digitação.
        await controller.stop();
        if (!mounted) {
          return;
        }

        // Abre o diálogo para digitar a quantidade.
        await _mostrarPopupQuantidade(context, provider, item);

        // Após fechar o popup, verifica novamente se a nota foi concluída.
        if (mounted &&
            provider.notaSelecionada != null &&
            provider.notaSelecionada!.completa) {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
            content: Text("NOTA CONCLUÍDA!"),
            backgroundColor: Colors.blueAccent,
          ));
          await Future.delayed(const Duration(seconds: 1));
          if (mounted) {
            Navigator.pop(context); // Fecha o scanner automaticamente.
          }
        } else {
          // Se não acabou, retoma a câmera para o próximo item.
          if (mounted) {
            setState(() => _bloqueado = false);
          }
        }
      }
    } else {
      // ERRO: Código lido não pertence à nota.
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Produto não pertence à nota!"),
          backgroundColor: Colors.red,
        ),
      );
      // Pausa maior (2s) em caso de erro para o usuário perceber o problema.
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) {
        setState(() => _bloqueado = false);
      }
    }
  }

  // --- DIÁLOGO DE QUANTIDADE ---
  // Exibe um popup para inserção manual da quantidade.
  Future<void> _mostrarPopupQuantidade(
      BuildContext context, ConferenciaProvider provider, ItemNota item) async {
    final qtdController =
        TextEditingController(text: "1"); // Valor padrão inicial.

    await showDialog(
      context: context,
      barrierDismissible:
          false, // Usuário OBRIGADO a clicar em Cancelar ou Confirmar.
      builder: (ctx) {
        return AlertDialog(
          title: Text(item.nomeProduto),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Informa o status atual do item (Esperado vs Lido).
              Text(
                  "Esperado: ${item.qtdEsperada} | Lido: ${item.qtdConferida}"),
              const SizedBox(height: 10),
              TextField(
                controller: qtdController,
                keyboardType: TextInputType.number, // Teclado numérico.
                autofocus: true, // Já abre com o foco no campo.
                // Permite apenas dígitos (evita vírgulas, pontos, letras).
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
              onPressed: () {
                Navigator.pop(ctx); // Fecha sem fazer nada.
              },
              child:
                  const Text("CANCELAR", style: TextStyle(color: Colors.red)),
            ),
            ElevatedButton(
              onPressed: () {
                int? qtd = int.tryParse(qtdController.text);
                if (qtd != null && qtd > 0) {
                  // Tenta adicionar a quantidade digitada.
                  String? erro =
                      provider.adicionarQuantidade(item.codigoBarras, qtd);
                  if (erro == null) {
                    Navigator.pop(ctx); // Sucesso: fecha o popup.
                  } else {
                    // Erro: Mostra aviso mas MANTÉM o popup aberto para correção.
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

  // --- CONSTRUÇÃO DA INTERFACE VISUAL ---
  @override
  Widget build(BuildContext context) {
    // Observa o provider para atualizar a UI quando o modo de leitura mudar.
    final provider = Provider.of<ConferenciaProvider>(context);

    return Scaffold(
      appBar: AppBar(title: const Text("Ler Código de Barras")),
      body: Stack(
        children: [
          // 1. CAMADA DE FUNDO: O Scanner da Câmera.
          MobileScanner(
            controller: controller,
            onDetect: _onDetect,
          ),

          // 2. CAMADA SUPERIOR: Painel de Controles (Rodapé).
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: Container(
              // Fundo semitransparente para garantir legibilidade dos botões sobre a imagem da câmera.
              color: Colors.black.withValues(alpha: 0.6),
              padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 10),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  // Indicador visual do modo de operação atual.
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

                  // Linha de botões de ação.
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      // --- BOTÃO DE FLASH ---
                      ValueListenableBuilder(
                        valueListenable: controller,
                        builder: (context, state, child) {
                          final isFlashOn = state.torchState == TorchState.on;
                          return IconButton.filled(
                            tooltip: "Lanterna",
                            style: IconButton.styleFrom(
                                backgroundColor: isFlashOn
                                    ? Colors
                                        .yellow // Destaque visual quando ligado.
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

                      // --- BOTÃO DE ALTERNAR MODO (Feature Importante) ---
                      IconButton.filled(
                        tooltip: "Alternar Modo de Leitura",
                        style: IconButton.styleFrom(
                          // Muda a cor do botão para indicar o estado ativo (Verde = Rápido).
                          backgroundColor: provider.leituraContinua
                              ? Colors.green
                              : Colors.grey[800],
                        ),
                        icon: Icon(
                          // Muda o ícone para representar a ação (Loop vs Checklist).
                          provider.leituraContinua
                              ? Icons.autorenew
                              : Icons.playlist_add_check,
                          color: Colors.white,
                          size: 32,
                        ),
                        onPressed: () {
                          // Inverte a configuração no Provider (e salva no disco).
                          provider
                              .toggleLeituraContinua(!provider.leituraContinua);
                        },
                      ),

                      // --- BOTÃO DE TROCAR CÂMERA (Frente/Trás) ---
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
