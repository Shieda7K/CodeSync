import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'scanner_page.dart';

class ConferenciaScreen extends StatelessWidget {
  const ConferenciaScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Acessa o estado global da conferência
    final provider = Provider.of<ConferenciaProvider>(context);
    final nota = provider.notaSelecionada;

    // Detecta se o tema do celular/app está escuro para ajustar cores manualmente
    final isDark = Theme.of(context).brightness == Brightness.dark;

    // Se não houver nota selecionada (erro ou delay), mostra loading
    if (nota == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return Scaffold(
      appBar: AppBar(title: Text("Conferência NF ${nota.numero}")),
      body: Column(
        children: [
          // --- CABEÇALHO DA NOTA ---
          Container(
            padding: const EdgeInsets.all(16),
            // Ajusta o fundo do cabeçalho dependendo do tema
            color: isDark ? Colors.grey[900] : Colors.grey[100],
            width: double.infinity,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text("Fornecedor: ${nota.fornecedor}",
                    style: const TextStyle(fontWeight: FontWeight.bold)),
                Text("Transportadora: ${nota.transportadora}"),
                const SizedBox(height: 5),

                // --- BARRA DE PROGRESSO ---
                LinearProgressIndicator(
                  // Calcula a porcentagem (ex: 5/10 = 0.5 ou 50%)
                  // Evita divisão por zero
                  value: nota.totalItens == 0
                      ? 0
                      : nota.itensConferidos / nota.totalItens,
                  backgroundColor: isDark ? Colors.grey[700] : Colors.grey[300],
                  // Se completou tudo fica verde, senão azul
                  valueColor: AlwaysStoppedAnimation<Color>(
                      nota.completa ? Colors.green : Colors.blue),
                ),
                Text(
                    "Progresso: ${nota.itensConferidos} / ${nota.totalItens} itens"),
              ],
            ),
          ),

          // --- LISTA DE PRODUTOS ---
          Expanded(
            child: ListView.builder(
              itemCount: nota.itens.length,
              itemBuilder: (ctx, i) {
                final item = nota.itens[i];

                // LÓGICA DE CORES DA LISTA (Visual Feedback)
                Color? cardColor;
                if (item.estaCompleto) {
                  // --- CORREÇÃO AQUI ---
                  // Substituímos .withOpacity(0.2) por .withValues(alpha: 0.2)
                  cardColor = isDark
                      ? Colors.green.withValues(alpha: 0.2)
                      : Colors.green[50];
                } else {
                  // Se não completou, usa cor padrão (null usa a do CardTheme) ou branco
                  cardColor = isDark ? null : Colors.white;
                }

                // Define cores dos badges (contadores) para garantir contraste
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
                            // Risca o texto se o item já foi totalmente conferido
                            decoration: item.estaCompleto
                                ? TextDecoration.lineThrough
                                : null)),
                    subtitle: Text("SKU: ${item.codigoBarras}"),
                    // Badge lateral mostrando "Qtd Lida / Qtd Total"
                    trailing: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: badgeColor,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        "${item.qtdConferida} / ${item.qtdEsperada}",
                        style: TextStyle(
                            fontWeight: FontWeight.bold, color: badgeTextColor),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),

          // --- RODAPÉ (BOTÃO DE AÇÃO) ---
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: SizedBox(
              width: double.infinity,
              height: 50,
              // Alterna o botão dinamicamente:
              // Se a nota está completa -> Botão Verde de Finalizar
              // Se falta item -> Botão Padrão de Escanear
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
                        // Navega para a tela da Câmera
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

  // Exibe popup de sucesso ao finalizar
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
                      provider
                          .finalizarConferencia(); // Limpa estado no Provider
                      Navigator.pop(ctx); // Fecha o Alerta
                      Navigator.pop(
                          context); // Volta para a tela anterior (Home)
                    },
                    child: const Text("OK"))
              ],
            ));
  }
}
