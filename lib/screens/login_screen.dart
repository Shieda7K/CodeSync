import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/conferencia_provider.dart'; // Acesso à lógica de login
import 'home_screen.dart'; // Para onde vamos após logar

// Usamos StatefulWidget pois esta tela tem "vida própria":
// Ela precisa atualizar a tela quando o usuário digita ou quando o loading gira.
class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  // --- CONTROLADORES DE TEXTO ---
  // Os controladores capturam o que é digitado para que possamos enviar os dados ao servidor.
  // Dica: Valores pré-preenchidos facilitam o fluxo de testes durante o desenvolvimento.
  final _emailController = TextEditingController(text: "admin@prodsync.com");
  final _passController = TextEditingController(text: "123");

  // Variável de estado para controlar se o spinner (rodinha de carregamento) está visível.
  bool _isLoading = false;

  // --- LÓGICA DE LOGIN ---
  void _fazerLogin() async {
    // 1. Fecha o teclado do celular imediatamente para melhorar a experiência visual.
    FocusScope.of(context).unfocus();

    // 2. Inicia o estado de carregamento. Isso desativa o botão e mostra o spinner.
    setState(() => _isLoading = true);

    // 3. Acessa o Provider de Conferência.
    // listen: false -> Indica que este método build não precisa ser re-executado se
    // os dados no Provider mudarem, pois estamos apenas disparando uma ação.
    final provider = Provider.of<ConferenciaProvider>(context, listen: false);

    // 4. Dispara a chamada assíncrona para a sua API em Node.js.
    bool sucesso =
        await provider.login(_emailController.text, _passController.text);

    // --- CORREÇÃO DE SEGURANÇA (ASYNC GAP) ---
    // Devido ao tempo de resposta da rede, o usuário pode ter saído da tela de login.
    // Verificamos se o widget ainda está "montado" (ativo) antes de manipular o contexto.
    if (!mounted) return;

    // 5. Finaliza o estado de carregamento.
    setState(() => _isLoading = false);

    if (sucesso) {
      // SUCESSO: Navega para a HomeScreen.
      // pushReplacement: Substitui o Login pela Home na pilha de navegação,
      // impedindo o usuário de voltar à tela de login após estar autenticado.
      Navigator.pushReplacement(
          context, MaterialPageRoute(builder: (_) => const HomeScreen()));
    } else {
      // ERRO: Exibe um SnackBar vermelho na parte inferior informando a falha.
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Credenciais inválidas! Tente admin@prodsync.com"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  // --- LIMPEZA DE MEMÓRIA ---
  // É fundamental descartar os controladores quando a tela é destruída para
  // evitar vazamentos de memória (memory leaks).
  @override
  void dispose() {
    _emailController.dispose();
    _passController.dispose();
    super.dispose();
  }

  // --- CONSTRUÇÃO DA INTERFACE ---
  @override
  Widget build(BuildContext context) {
    // Detecta se o tema atual é Dark para ajustar o contraste dos elementos.
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      // Fundo adaptável: Cinza escuro para Dark Mode, Cinza claro para Light Mode.
      backgroundColor: isDark ? Colors.grey[900] : Colors.grey[200],

      // SingleChildScrollView: Essencial para evitar erros de layout quando
      // o teclado virtual aparece e "espreme" o conteúdo.
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // --- IDENTIDADE VISUAL ---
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

                // --- INPUT: EMAIL ---
                TextField(
                  controller: _emailController,
                  keyboardType: TextInputType
                      .emailAddress, // Otimiza o teclado com o caractere '@'.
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

                // --- INPUT: SENHA ---
                TextField(
                  controller: _passController,
                  obscureText: true, // Mascara os caracteres para segurança.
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

                // --- BOTÃO DE ACESSO ---
                SizedBox(
                  width: double.infinity, // Ocupa toda a largura da tela.
                  height: 50,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.blue[700],
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(8),
                      ),
                    ),
                    // Se estiver carregando, o clique é desativado (null).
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

                // --- TEXTO DE SUPORTE ---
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
