import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';
import 'conferencia_screen.dart';
import 'login_screen.dart';
import 'settings_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Obtém a instância do Provider.
    // Como não definimos "listen: false", essa tela será reconstruída
    // toda vez que chamar "notifyListeners()" no Provider.
    final provider = Provider.of<ConferenciaProvider>(context);
    final user = provider.usuarioLogado;

    return Scaffold(
      // --- BARRA SUPERIOR (APPBAR) ---
      appBar: AppBar(
        title: const Text("Notas Pendentes"),
        // Usa a cor do usuário (ou azul padrão) para personalizar o tema
        backgroundColor: user?.themeColor ?? Colors.blue,
        foregroundColor: Colors.white,
      ),

      // --- MENU LATERAL (DRAWER) ---
      drawer: Drawer(
        child: ListView(
          // Remove o padding padrão para que o cabeçalho toque o topo da tela
          padding: EdgeInsets.zero,
          children: [
            // Cabeçalho pronto do Material Design para perfil
            UserAccountsDrawerHeader(
              accountName: Text(user?.name ?? ""),
              accountEmail: Text(user?.email ?? ""),
              currentAccountPicture: CircleAvatar(
                backgroundColor: Colors.white,
                child: Text(
                  user?.name[0] ?? "U", // Primeira letra do nome
                  style: TextStyle(fontSize: 24, color: user?.themeColor),
                ),
              ),
              // Fundo do cabeçalho combinando com o tema
              decoration: BoxDecoration(color: user?.themeColor),
            ),

            // Informações da Empresa (Apenas leitura)
            ListTile(
              leading: const Icon(Icons.business),
              title: Text("Empresa: ${user?.company}"),
              subtitle: Text("ERP: ${user?.erpType}"),
            ),
            const Divider(), // Linha separadora

            // Navegação para Configurações
            ListTile(
              leading: const Icon(Icons.settings),
              title: const Text("Configurações"),
              onTap: () {
                Navigator.pop(context); // Fecha o Drawer primeiro
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const SettingsScreen()),
                );
              },
            ),

            // Botão de Sair (Logout)
            ListTile(
              leading: const Icon(Icons.exit_to_app),
              title: const Text("Sair"),
              onTap: () {
                provider.logout(); // Limpa os dados do usuário no Provider
                // Substitui a tela atual pela de Login (impede voltar com botão "Voltar")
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
      // Verifica se a lista está vazia para mostrar mensagem ou a lista
      body: provider.notasFiscais.isEmpty
          ? const Center(child: Text("Nenhuma nota encontrada."))
          : RefreshIndicator(
              // Permite puxar a lista para baixo para atualizar (Pull-to-refresh)
              onRefresh: provider.buscarNovasNotas,
              child: ListView.builder(
                // Quantidade de itens na lista
                itemCount: provider.notasFiscais.length,
                itemBuilder: (ctx, i) {
                  final nf = provider.notasFiscais[i];
                  return Card(
                    margin:
                        const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    child: ListTile(
                      // Ícone à esquerda muda cor e símbolo baseados no status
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
                      // Ao clicar, define a nota selecionada e vai para a conferência
                      onTap: () {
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

      // --- BOTÃO FLUTUANTE (AÇÃO RÁPIDA) ---
      floatingActionButton: FloatingActionButton.extended(
        label: const Text("Atualizar"),
        icon: const Icon(Icons.sync),
        backgroundColor: user?.themeColor,
        // MELHORIA APLICADA: Lógica assíncrona segura
        onPressed: () async {
          // Feedback inicial
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text("Buscando no ERP..."),
              duration: Duration(seconds: 1), // Curta duração para não travar
            ),
          );

          // Aguarda a busca de dados (pode demorar)
          await provider.buscarNovasNotas();

          // Verificação de segurança: Checa se a tela ainda existe antes de usar o context
          // Isso evita erros se o usuário tiver saído da tela durante o carregamento
          if (context.mounted) {
            ScaffoldMessenger.of(context).clearSnackBars(); // Remove o anterior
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
