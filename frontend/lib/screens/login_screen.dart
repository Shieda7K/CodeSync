import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'home_screen.dart';
import '../config/env_config.dart'; // Importante para salvar a URL personalizada

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _emailController = TextEditingController(text: "admin@prodsync.com");
  final _passController = TextEditingController(text: "123");
  bool _isLoading = false;

  // --- CONFIGURAÇÃO DE URL (NGROK/LOCAL/PROD) ---
  // Abre o diálogo para o usuário digitar a URL manualmente
  void _showConfigDialog() async {
    String currentUrl = await EnvConfig.baseUrl; // Busca o valor atual salvo
    final urlController = TextEditingController(text: currentUrl);

    if (!mounted) return;

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text("Configurar Servidor"),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              "Insira a URL do Ngrok ou IP Local:",
              style: TextStyle(fontSize: 12),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: urlController,
              decoration: const InputDecoration(
                hintText: "https://abcd-123.ngrok-free.app",
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text("CANCELAR"),
          ),
          ElevatedButton(
            onPressed: () async {
              // Salva a nova URL no disco do celular
              await EnvConfig.saveCustomUrl(urlController.text);
              if (!context.mounted) return;
              if (mounted) Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(
                    content: Text("Servidor atualizado com sucesso!")),
              );
            },
            child: const Text("SALVAR"),
          ),
        ],
      ),
    );
  }

  void _fazerLogin() async {
    FocusScope.of(context).unfocus();
    setState(() => _isLoading = true);

    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    bool sucesso =
        await provider.login(_emailController.text, _passController.text);

    if (!mounted) return;
    setState(() => _isLoading = false);

    if (sucesso) {
      Navigator.pushReplacement(
          context, MaterialPageRoute(builder: (_) => const HomeScreen()));
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Credenciais inválidas! Tente admin@prodsync.com"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  @override
  void dispose() {
    _emailController.dispose();
    _passController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      backgroundColor: isDark ? Colors.grey[900] : Colors.grey[200],
      // ADICIONADO: AppBar transparente apenas para segurar o botão de configurações
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        actions: [
          IconButton(
            icon: Icon(
              Icons.settings,
              color: isDark ? Colors.white70 : Colors.black54,
            ),
            onPressed: _showConfigDialog,
          ),
        ],
      ),
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.inventory,
                    size: 80,
                    color: isDark ? Colors.blueGrey[200] : Colors.blueGrey),
                const SizedBox(height: 20),
                Text(
                  "WMS • ProdSync",
                  style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: isDark ? Colors.white : Colors.black87),
                ),
                const SizedBox(height: 40),
                TextField(
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress,
                  style: TextStyle(color: isDark ? Colors.white : Colors.black),
                  decoration: InputDecoration(
                    labelText: "Email",
                    labelStyle: TextStyle(
                        color: isDark ? Colors.grey[400] : Colors.grey[700]),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: isDark ? Colors.grey[800] : Colors.white,
                    prefixIcon: const Icon(Icons.email),
                  ),
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: _passController,
                  obscureText: true,
                  style: TextStyle(color: isDark ? Colors.white : Colors.black),
                  decoration: InputDecoration(
                    labelText: "Senha",
                    labelStyle: TextStyle(
                        color: isDark ? Colors.grey[400] : Colors.grey[700]),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: isDark ? Colors.grey[800] : Colors.white,
                    prefixIcon: const Icon(Icons.lock),
                  ),
                ),
                const SizedBox(height: 24),
                SizedBox(
                  width: double.infinity,
                  height: 50,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.blue[700],
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(8),
                      ),
                    ),
                    onPressed: _isLoading ? null : _fazerLogin,
                    child: _isLoading
                        ? const SizedBox(
                            height: 24,
                            width: 24,
                            child: CircularProgressIndicator(
                                color: Colors.white, strokeWidth: 2),
                          )
                        : const Text("ENTRAR",
                            style: TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                  ),
                ),
                const SizedBox(height: 20),
                Text("Dica: admin@prodsync.com ou admin@bling.com",
                    textAlign: TextAlign.center,
                    style: TextStyle(
                        fontSize: 12,
                        color: isDark ? Colors.grey[500] : Colors.grey[600])),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
