import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import '../models/nota_fiscal.dart';
import 'conferencia_screen.dart';
import 'login_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<ConferenciaProvider>(context);
    final user = provider.usuarioLogado;

    return Scaffold(
      appBar: AppBar(
        title: const Text("Notas Pendentes"),
        backgroundColor: user?.themeColor ?? Colors.blue,
        foregroundColor: Colors.white,
      ),
      drawer: Drawer(
        child: ListView(
          padding: EdgeInsets.zero,
          children: [
            UserAccountsDrawerHeader(
              accountName: Text(user?.name ?? ""),
              accountEmail: Text(user?.email ?? ""),
              currentAccountPicture: CircleAvatar(
                  backgroundColor: Colors.white,
                  child: Text(user?.name[0] ?? "U",
                      style: TextStyle(fontSize: 24, color: user?.themeColor))),
              decoration: BoxDecoration(color: user?.themeColor),
            ),
            ListTile(
              leading: const Icon(Icons.business),
              title: Text("Empresa: ${user?.company}"),
              subtitle: Text("ERP: ${user?.erpType}"),
            ),
            const Divider(),
            ListTile(
              leading: const Icon(Icons.settings),
              title: const Text("Configurações"),
              onTap: () {},
            ),
            ListTile(
              leading: const Icon(Icons.exit_to_app),
              title: const Text("Sair"),
              onTap: () {
                provider.logout();
                Navigator.pushReplacement(context,
                    MaterialPageRoute(builder: (_) => const LoginScreen()));
              },
            ),
          ],
        ),
      ),
      body: provider.notasFiscais.isEmpty
          ? const Center(child: Text("Nenhuma nota encontrada."))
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
                      leading: CircleAvatar(
                        backgroundColor: nf.status == StatusNF.concluido
                            ? Colors.green
                            : Colors.orange,
                        child: Icon(
                            nf.status == StatusNF.concluido
                                ? Icons.check
                                : Icons.local_shipping,
                            color: Colors.white),
                      ),
                      title: Text("NF: ${nf.numero}",
                          style: const TextStyle(fontWeight: FontWeight.bold)),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(nf.fornecedor),
                          Text("Transp: ${nf.transportadora}",
                              style: const TextStyle(fontSize: 12)),
                        ],
                      ),
                      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                      onTap: () {
                        provider.selecionarNota(nf);
                        Navigator.push(
                            context,
                            MaterialPageRoute(
                                builder: (_) => const ConferenciaScreen()));
                      },
                    ),
                  );
                },
              ),
            ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () async {
          ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text("Buscando no ERP...")));
          await provider.buscarNovasNotas();
        },
        label: const Text("Atualizar"),
        icon: const Icon(Icons.sync),
        backgroundColor: user?.themeColor,
      ),
    );
  }
}
