import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'login_screen.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Consumer: "Escuta" o provider. Sempre que notifyListeners() é chamado lá,
    // este builder roda de novo para atualizar a tela (ex: mudar switch de som).
    return Consumer<ConferenciaProvider>(
      builder: (context, provider, child) {
        final user = provider.usuarioLogado;

        return Scaffold(
          appBar: AppBar(title: const Text("Configurações")),
          body: ListView(
            children: [
              // --- PERFIL DO USUÁRIO ---
              // Widget pronto do Flutter que cria um cabeçalho bonito de perfil
              UserAccountsDrawerHeader(
                decoration:
                    BoxDecoration(color: user?.themeColor ?? Colors.grey),
                accountName: Text(user?.name ?? "Usuário",
                    style: const TextStyle(
                        color: Colors.white, fontWeight: FontWeight.bold)),
                accountEmail: Text(user?.email ?? "email@empresa.com",
                    style: const TextStyle(color: Colors.white70)),
                currentAccountPicture: CircleAvatar(
                  backgroundColor: Colors.white,
                  child: Text(user?.name[0] ?? "U",
                      style: TextStyle(color: user?.themeColor, fontSize: 24)),
                ),
              ),

              // --- SEÇÃO SCANNER ---
              const Padding(
                padding: EdgeInsets.all(16.0),
                child: Text("SCANNER",
                    style: TextStyle(
                        fontWeight: FontWeight.bold, color: Colors.grey)),
              ),

              // SwitchListTile: Combina um Texto, um Ícone e um Switch numa linha só
              SwitchListTile(
                title: const Text("Som de Confirmação"),
                value: provider.somAtivado,
                secondary: const Icon(Icons.volume_up),
                // Chama o método do provider para salvar a configuração
                onChanged: (val) => provider.toggleSom(val),
              ),
              SwitchListTile(
                title: const Text("Vibração"),
                value: provider.vibracaoAtivada,
                secondary: const Icon(Icons.vibration),
                onChanged: (val) => provider.toggleVibracao(val),
              ),
              SwitchListTile(
                title: const Text("Leitura Contínua"),
                subtitle: const Text(
                    "Adiciona 1 item automaticamente sem abrir popup"),
                value: provider.leituraContinua,
                secondary: const Icon(Icons.playlist_add_check),

                // --- CORREÇÃO AQUI ---
                // Substituído activeColor (depreciado) por activeThumbColor
                activeThumbColor: Colors.orange,

                onChanged: (val) => provider.toggleLeituraContinua(val),
              ),

              const Divider(),

              // --- SEÇÃO INTERFACE ---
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
                onChanged: (val) => provider.toggleModoEscuro(val),
              ),

              const Divider(),

              // --- AÇÕES GERAIS ---
              ListTile(
                leading: const Icon(Icons.sync),
                title: const Text("Sincronizar Dados"),
                onTap: () async {
                  // Feedback visual imediato
                  ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text("Sincronizando...")));

                  // Chama a função assíncrona do provider
                  await provider.buscarNovasNotas();

                  // Feedback de conclusão (verifica se o widget ainda existe montado)
                  if (context.mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                        content: Text("Sincronização concluída!"),
                        backgroundColor: Colors.green));
                  }
                },
              ),

              const SizedBox(height: 30),

              // --- BOTÃO DE LOGOUT ---
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: OutlinedButton.icon(
                  icon: const Icon(Icons.logout, color: Colors.red),
                  label: const Text("SAIR DA CONTA",
                      style: TextStyle(color: Colors.red)),
                  style: OutlinedButton.styleFrom(
                      side: const BorderSide(color: Colors.red)),
                  onPressed: () {
                    provider.logout();
                    // Remove todas as telas anteriores da pilha e vai pro Login
                    Navigator.of(context).pushAndRemoveUntil(
                        MaterialPageRoute(
                            builder: (context) => const LoginScreen()),
                        (Route<dynamic> route) => false);
                  },
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
