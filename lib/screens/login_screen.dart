import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart';
import 'home_screen.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  // Controllers permitem capturar o texto digitado nos campos
  // Dica: Definimos valores iniciais (text: ...) para facilitar testes rápidos
  final _emailController = TextEditingController(text: "admin@bling.com");
  final _passController = TextEditingController(text: "123");

  // Variável de estado para controlar o loading (spinner)
  bool _isLoading = false;

  // --- LÓGICA DE LOGIN ---
  void _fazerLogin() async {
    // Esconde o teclado para melhor UX ao iniciar o processo
    FocusScope.of(context).unfocus();

    // Inicia o loading visual
    setState(() => _isLoading = true);

    // Acessa o provider sem "listen: true" (listen: false)
    // Pois estamos apenas chamando um método, não reconstruindo a tela baseada em dados
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // Aguarda a simulação de login (delay de 1s definido no provider)
    bool sucesso =
        await provider.login(_emailController.text, _passController.text);

    // --- CORREÇÃO DE SEGURANÇA (ASYNC GAP) ---
    // Verificamos se a tela ainda existe (mounted) antes de tentar atualizá-la.
    // Se o usuário saiu da tela durante o 'await', paramos aqui para evitar crash.
    if (!mounted) return;

    // Para o loading visual
    setState(() => _isLoading = false);

    if (sucesso) {
      // pushReplacement: Substitui a tela atual (Login) pela Home.
      // Isso impede que o usuário volte para o Login apertando "Voltar".
      Navigator.pushReplacement(
          context, MaterialPageRoute(builder: (_) => const HomeScreen()));
    } else {
      // Feedback de erro
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Credenciais inválidas! Tente admin@bling.com"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  // É boa prática descartar os controllers quando a tela morre para liberar memória
  @override
  void dispose() {
    _emailController.dispose();
    _passController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    // Detecta configurações do sistema (Dark Mode vs Light Mode)
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      // Fundo adaptável: Escuro no Dark Mode, Cinza claro no Light Mode
      backgroundColor: isDark ? Colors.grey[900] : Colors.grey[200],

      // Center + SingleChildScrollView garante que a tela role se o teclado cobrir os campos
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // --- LOGO / ÍCONE ---
                Icon(Icons.inventory,
                    size: 80,
                    // Cor adaptável
                    color: isDark ? Colors.blueGrey[200] : Colors.blueGrey),
                const SizedBox(height: 20),
                Text(
                  "WMS • ProdSync",
                  style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      // Texto Branco no escuro, Preto no claro
                      color: isDark ? Colors.white : Colors.black87),
                ),
                const SizedBox(height: 40),

                // --- CAMPO EMAIL ---
                TextField(
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress, // Teclado com @
                  style: TextStyle(color: isDark ? Colors.white : Colors.black),
                  decoration: InputDecoration(
                    labelText: "Email",
                    labelStyle: TextStyle(
                        color: isDark ? Colors.grey[400] : Colors.grey[700]),
                    border: const OutlineInputBorder(),
                    filled: true,
                    // Campo cinza escuro no Dark Mode para não ofuscar
                    fillColor: isDark ? Colors.grey[800] : Colors.white,
                    prefixIcon: const Icon(Icons.email),
                  ),
                ),
                const SizedBox(height: 16),

                // --- CAMPO SENHA ---
                TextField(
                  controller: _passController,
                  obscureText: true, // Esconde os caracteres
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

                // --- BOTÃO DE LOGIN ---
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
                    // Se estiver carregando, desativa o clique (null)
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

                // --- DICA DE RODAPÉ ---
                Text("Dica: admin@bling.com ou admin@prodsync.com",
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
