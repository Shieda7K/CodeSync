import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart'; // Acesso aos dados do app
import '../models/nota_fiscal.dart'; // Modelo de dados da nota
import 'conferencia_screen.dart'; // Tela de detalhes da nota
import 'login_screen.dart'; // Tela de login (para o logout)
import 'settings_screen.dart'; // Tela de configurações

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // --- ACESSO AO ESTADO (PROVIDER) ---
    // Obtém a instância do ConferenciaProvider. O Flutter "escuta" este objeto:
    // sempre que 'notifyListeners()' for chamado no Provider, este build será executado novamente.
    final provider = Provider.of<ConferenciaProvider>(context);

    // Recupera os dados do usuário para aplicar a identidade visual (cores e nome).
    final user = provider.usuarioLogado;

    return Scaffold(
      // --- BARRA SUPERIOR (APPBAR) ---
      appBar: AppBar(
        title: const Text("Notas Pendentes"),
        // Dinamismo: A cor da barra é definida pelo 'themeColor' do usuário vindo do backend.
        backgroundColor: user?.themeColor ?? Colors.blue,
        foregroundColor: Colors.white,
      ),

      // --- MENU LATERAL (DRAWER) ---
      // Menu deslizante (Drawer) contendo informações do perfil e links de navegação.
      drawer: Drawer(
        child: ListView(
          padding: EdgeInsets
              .zero, // Faz o fundo colorido ocupar até o topo da tela.
          children: [
            // --- CABEÇALHO DO PERFIL ---
            UserAccountsDrawerHeader(
              accountName: Text(user?.name ?? ""),
              accountEmail: Text(user?.email ?? ""),
              // Exibe a primeira letra do nome do operador dentro de um círculo branco.
              currentAccountPicture: CircleAvatar(
                backgroundColor: Colors.white,
                child: Text(
                  user?.name[0] ?? "U",
                  style: TextStyle(fontSize: 24, color: user?.themeColor),
                ),
              ),
              decoration: BoxDecoration(color: user?.themeColor),
            ),

            // --- INFORMAÇÕES DA EMPRESA ---
            ListTile(
              leading: const Icon(Icons.business),
              title: Text("Empresa: ${user?.company}"),
              subtitle: Text("ERP: ${user?.erpType}"),
            ),
            const Divider(), // Divisória visual.

            // --- NAVEGAÇÃO: CONFIGURAÇÕES ---
            ListTile(
              leading: const Icon(Icons.settings),
              title: const Text("Configurações"),
              onTap: () {
                Navigator.pop(
                    context); // Fecha o Drawer antes de abrir a nova tela.
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const SettingsScreen()),
                );
              },
            ),

            // --- AÇÃO: LOGOUT ---
            ListTile(
              leading: const Icon(Icons.exit_to_app),
              title: const Text("Sair"),
              onTap: () {
                provider.logout(); // Limpa tokens e dados da memória.

                // pushReplacement: Substitui a Home pelo Login na pilha de navegação,
                // impedindo o usuário de voltar para a Home deslogado.
                Navigator.pushReplacement(
                  context,
                  MaterialPageRoute(builder: (_) => const LoginScreen()),
                );
              },
            ),
          ],
        ),
      ),

      // --- CORPO DA TELA (LISTA DE NOTAS) ---
      body: provider.notasFiscais.isEmpty
          // Exibição condicional: se a lista estiver vazia, mostra um aviso centralizado.
          ? const Center(child: Text("Nenhuma nota encontrada."))
          // RefreshIndicator: permite puxar a lista para baixo para sincronizar com o servidor.
          : RefreshIndicator(
              onRefresh: provider.buscarNovasNotas,
              child: ListView.builder(
                itemCount: provider.notasFiscais.length,
                itemBuilder: (ctx, i) {
                  final nf = provider.notasFiscais[i];

                  return Card(
                    margin:
                        const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    child: ListTile(
                      // Leading: ícone que muda de cor conforme o status da conferência.
                      leading: CircleAvatar(
                        backgroundColor: nf.status == StatusNF.concluido
                            ? Colors.green
                            : Colors.orange,
                        child: Icon(
                          nf.status == StatusNF.concluido
                              ? Icons.check
                              : Icons.local_shipping,
                          color: Colors.white,
                        ),
                      ),
                      title: Text(
                        "NF: ${nf.numero}",
                        style: const TextStyle(fontWeight: FontWeight.bold),
                      ),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(nf.fornecedor),
                          Text(
                            "Transp: ${nf.transportadora}",
                            style: const TextStyle(fontSize: 12),
                          ),
                        ],
                      ),
                      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                      onTap: () {
                        // Ao clicar, a nota é injetada no estado global (Provider)
                        // e o app navega para a tela de conferência detalhada.
                        provider.selecionarNota(nf);
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) => const ConferenciaScreen(),
                          ),
                        );
                      },
                    ),
                  );
                },
              ),
            ),

      // --- BOTÃO FLUTUANTE (FAB) ---
      // Atalho rápido para forçar a sincronização com o banco de dados Node.js.
      floatingActionButton: FloatingActionButton.extended(
        label: const Text("Atualizar"),
        icon: const Icon(Icons.sync),
        backgroundColor: user?.themeColor,
        onPressed: () async {
          // Feedback tátil: SnackBar informa que a busca começou.
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text("Buscando no ERP..."),
              duration: Duration(seconds: 1),
            ),
          );

          // Chama o método assíncrono que realiza o HTTP GET no backend.
          await provider.buscarNovasNotas();

          // SEGURANÇA: Verifica se o widget ainda está na árvore (mounted)
          // antes de tentar mostrar o SnackBar de sucesso, evitando crashes.
          if (context.mounted) {
            ScaffoldMessenger.of(context).clearSnackBars();
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(
                content: Text("Lista atualizada com sucesso!"),
                backgroundColor: Colors.green,
              ),
            );
          }
        },
      ),
    );
  }
}
