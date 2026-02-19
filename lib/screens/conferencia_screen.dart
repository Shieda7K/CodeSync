import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'scanner_page.dart';

class ConferenciaScreen extends StatefulWidget {
  const ConferenciaScreen({super.key});

  @override
  State<ConferenciaScreen> createState() => _ConferenciaScreenState();
}

class _ConferenciaScreenState extends State<ConferenciaScreen> {
  // Variável de estado para controlar a trava e o visual do botão de finalização
  bool _isFinalizando = false;

  @override
  Widget build(BuildContext context) {
    // Acessa o estado global para obter a nota que foi selecionada na tela anterior.
    final provider = Provider.of<ConferenciaProvider>(context);
    final nota = provider.notaSelecionada;

    // Identifica se o sistema está em modo escuro para aplicar contrastes manuais em cores.
    final isDark = Theme.of(context).brightness == Brightness.dark;

    // --- SEGURANÇA ---
    // Caso a nota seja nula (por erro de estado ou reinício inesperado), exibe um loading centralizado.
    if (nota == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return Scaffold(
      appBar: AppBar(title: Text("Conferência NF ${nota.numero}")),
      body: Column(
        children: [
          // --- CABEÇALHO DE INFORMAÇÕES ---
          // Exibe o fornecedor, transportadora e a barra de progresso geral da nota.
          Container(
            padding: const EdgeInsets.all(16),
            color: isDark
                ? Colors.grey[900]
                : Colors.grey[100], // Fundo adaptável ao tema.
            width: double.infinity,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text("Fornecedor: ${nota.fornecedor}",
                    style: const TextStyle(fontWeight: FontWeight.bold)),
                Text("Transportadora: ${nota.transportadora}"),
                const SizedBox(height: 5),

                // BARRA DE PROGRESSO
                LinearProgressIndicator(
                  // Calcula o progresso dividindo itens lidos pelo total esperado.
                  value: nota.totalItens == 0
                      ? 0
                      : nota.itensConferidos / nota.totalItens,
                  backgroundColor: isDark ? Colors.grey[700] : Colors.grey[300],
                  // Se a conferência terminou, a barra fica verde; caso contrário, azul.
                  valueColor: AlwaysStoppedAnimation<Color>(
                      nota.completa ? Colors.green : Colors.blue),
                ),
                Text(
                    "Progresso: ${nota.itensConferidos} / ${nota.totalItens} itens"),
              ],
            ),
          ),

          // --- LISTAGEM DE ITENS (CORPO) ---
          Expanded(
            child: ListView.builder(
              itemCount: nota.itens.length,
              itemBuilder: (ctx, i) {
                final item = nota.itens[i];

                // Lógica visual: Se o item está completo, o card ganha um fundo verde suave.
                Color? cardColor;
                if (item.estaCompleto) {
                  cardColor = isDark
                      ? Colors.green.withValues(
                          alpha: 0.2) // Nova sintaxe de transparência.
                      : Colors.green[50];
                } else {
                  cardColor = isDark ? null : Colors.white;
                }

                // Cores do Badge lateral (indicador numérico).
                Color badgeColor = item.estaCompleto
                    ? Colors.green
                    : (isDark ? Colors.grey[700]! : Colors.grey[300]!);
                Color badgeTextColor = item.estaCompleto
                    ? Colors.white
                    : (isDark ? Colors.white : Colors.black);

                return Card(
                  color: cardColor,
                  margin:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  child: ListTile(
                    title: Text(item.nomeProduto,
                        style: TextStyle(
                            // Se o item está completo, risca o nome para indicar conferência finalizada.
                            decoration: item.estaCompleto
                                ? TextDecoration.lineThrough
                                : null)),
                    subtitle: Text("SKU: ${item.codigoBarras}"),

                    // Mostra o contador de "Bipados / Esperados" em uma caixa arredondada.
                    trailing: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                          color: badgeColor,
                          borderRadius: BorderRadius.circular(8)),
                      child: Text("${item.qtdConferida} / ${item.qtdEsperada}",
                          style: TextStyle(
                              fontWeight: FontWeight.bold,
                              color: badgeTextColor)),
                    ),
                  ),
                );
              },
            ),
          ),

          // --- RODAPÉ DE AÇÃO ---
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: SizedBox(
              width: double.infinity,
              height: 50,
              // LÓGICA DO BOTÃO:
              // Se a nota está 100% conferida, mostra o botão verde de "FINALIZAR".
              // Caso contrário, mostra o botão azul de abrir o "SCANNER".
              child: nota.completa
                  ? ElevatedButton.icon(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: Colors.green,
                        disabledBackgroundColor: Colors.green
                            .withValues(alpha: 0.6), // Cor do botão bloqueado
                      ),
                      // Troca o ícone por um loading se estiver enviando
                      icon: _isFinalizando
                          ? const SizedBox(
                              width: 20,
                              height: 20,
                              child: CircularProgressIndicator(
                                  color: Colors.white, strokeWidth: 2))
                          : const Icon(Icons.check, color: Colors.white),
                      label: Text(
                          _isFinalizando
                              ? "A ENVIAR..."
                              : "FINALIZAR E ATUALIZAR ESTOQUE",
                          style: const TextStyle(color: Colors.white)),
                      // Se estiver enviando, onPressed vira 'null' e trava o botão
                      onPressed: _isFinalizando
                          ? null
                          : () async {
                              // 1. Trava a tela e altera o visual do botão
                              setState(() {
                                _isFinalizando = true;
                              });

                              // 2. Chama a API no backend (Node.js) e aguarda a resposta
                              await provider.finalizarConferencia();

                              // Verifica se a tela ainda existe antes de usar o context
                              if (!context.mounted) {
                                return;
                              }

                              // 3. Destrava a tela
                              setState(() {
                                _isFinalizando = false;
                              });

                              // 4. Exibe confirmação de sucesso APÓS envio para a API.
                              showDialog(
                                  context: context,
                                  barrierDismissible:
                                      false, // Impede clique fora para fechar
                                  builder: (ctx) => AlertDialog(
                                        title: const Text("Sucesso",
                                            style:
                                                TextStyle(color: Colors.green)),
                                        content: const Text(
                                            "Nota finalizada! Estoque atualizado no ERP."),
                                        actions: [
                                          TextButton(
                                              onPressed: () {
                                                Navigator.pop(
                                                    ctx); // Fecha popup.
                                                Navigator.pop(
                                                    context); // Volta à Home.
                                              },
                                              child: const Text("OK"))
                                        ],
                                      ));
                            },
                    )
                  : ElevatedButton.icon(
                      icon: const Icon(Icons.qr_code_scanner),
                      label: const Text("ESCANEAR PRODUTOS"),
                      onPressed: () {
                        // Navega para a tela da câmera.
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
}
