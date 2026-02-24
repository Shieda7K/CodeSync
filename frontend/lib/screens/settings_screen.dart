import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'login_screen.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Consumer: Ouve o Provider. Sempre que um interruptor (Switch) for clicado,
    // o Provider notificará esta tela para redesenhar o estado visual correto.
    return Consumer<ConferenciaProvider>(
      builder: (context, provider, child) {
        final user = provider.usuarioLogado;

        return Scaffold(
          appBar: AppBar(title: const Text("Configurações")),
          body: ListView(
            children: [
              // --- SEÇÃO: PERFIL DO USUÁRIO ---
              // Exibe as informações de quem está operando o coletor.
              UserAccountsDrawerHeader(
                decoration:
                    BoxDecoration(color: user?.themeColor ?? Colors.grey),
                accountName: Text(user?.name ?? "Usuário",
                    style: const TextStyle(
                        color: Colors.white, fontWeight: FontWeight.bold)),
                accountEmail: Text(user?.email ?? "",
                    style: const TextStyle(color: Colors.white70)),
                currentAccountPicture: CircleAvatar(
                  backgroundColor: Colors.white,
                  child: Text(user?.name[0] ?? "U",
                      style: TextStyle(color: user?.themeColor, fontSize: 24)),
                ),
              ),

              // --- SEÇÃO: SCANNER ---
              // Configurações de feedback do hardware durante a conferência.
              const Padding(
                padding: EdgeInsets.all(16.0),
                child: Text("SCANNER",
                    style: TextStyle(
                        fontWeight: FontWeight.bold, color: Colors.grey)),
              ),
              SwitchListTile(
                title: const Text("Som de Confirmação"),
                value: provider.somAtivado,
                secondary: const Icon(Icons.volume_up),
                onChanged: (val) => provider.toggleSom(val),
              ),
              SwitchListTile(
                title: const Text("Vibração"),
                value: provider.vibracaoAtivada,
                secondary: const Icon(Icons.vibration),
                onChanged: (val) => provider.toggleVibracao(val),
              ),

              const Divider(),

              // --- SEÇÃO: INTERFACE ---
              // Opções de acessibilidade visual.
              const Padding(
                padding: EdgeInsets.all(16.0),
                child: Text("INTERFACE",
                    style: TextStyle(
                        fontWeight: FontWeight.bold, color: Colors.grey)),
              ),
              SwitchListTile(
                title: const Text("Modo Escuro"),
                value: provider.modoEscuro,
                secondary: const Icon(Icons.dark_mode),
                // Essa alteração reflete em todo o app via MaterialApp no main.dart.
                onChanged: (val) => provider.toggleModoEscuro(val),
              ),

              const Divider(),

              // --- SEÇÃO: AJUDA ---
              // Guia rápido para reduzir erros operacionais.
              const Padding(
                padding: EdgeInsets.all(16.0),
                child: Text("AJUDA",
                    style: TextStyle(
                        fontWeight: FontWeight.bold, color: Colors.grey)),
              ),
              ListTile(
                leading: const Icon(Icons.help_outline, color: Colors.blue),
                title: const Text("Como usar o App"),
                trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                onTap: () => _mostrarAjuda(context),
              ),

              const Divider(),

              // --- SEÇÃO: AÇÕES GERAIS ---
              ListTile(
                leading: const Icon(Icons.sync),
                title: const Text("Sincronizar Dados"),
                onTap: () async {
                  // Feedback imediato de processamento.
                  ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text("Sincronizando...")));

                  // Força uma nova busca de notas no backend Node.js.
                  await provider.buscarNovasNotas();

                  if (context.mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                        content: Text("Sincronização concluída!"),
                        backgroundColor: Colors.green));
                  }
                },
              ),

              const SizedBox(height: 30),

              // --- BOTÃO: SAIR (LOGOUT) ---
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: OutlinedButton.icon(
                  icon: const Icon(Icons.logout, color: Colors.red),
                  label: const Text("SAIR DA CONTA",
                      style: TextStyle(color: Colors.red)),
                  style: OutlinedButton.styleFrom(
                      side: const BorderSide(color: Colors.red)),
                  onPressed: () {
                    provider.logout(); // Limpa dados sensíveis da memória.
                    // Limpa a pilha de navegação e volta para a tela de Login.
                    Navigator.of(context).pushAndRemoveUntil(
                        MaterialPageRoute(
                            builder: (context) => const LoginScreen()),
                        (Route<dynamic> route) => false);
                  },
                ),
              ),
              const SizedBox(height: 30),
            ],
          ),
        );
      },
    );
  }

  // --- POPUP DE AJUDA ---
  // Um resumo estratégico para o conferente entender o fluxo do WMS.
  void _mostrarAjuda(BuildContext context) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Row(
          children: [
            Icon(Icons.school, color: Colors.blue),
            SizedBox(width: 10),
            Text("Guia Rápido"),
          ],
        ),
        content: const SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text("1. Notas Pendentes",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              Text(
                  "Visualize e escolha uma nota fiscal para iniciar a conferência."),
              SizedBox(height: 10),
              Text("2. Conferência",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              Text(
                  "Use o botão de escaneamento para validar os itens físicos contra o sistema."),
              SizedBox(height: 10),
              Text("3. Modos de Leitura",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              Text(
                  "Alterne entre o Modo Rápido (bip direto) ou Modo Conferência (digitar quantidade) diretamente na tela da câmera."),
              SizedBox(height: 10),
              Text("4. Finalização",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              Text(
                  "Ao atingir 100%, finalize para sincronizar o estoque com o ERP."),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text("ENTENDI"),
          ),
        ],
      ),
    );
  }
}
