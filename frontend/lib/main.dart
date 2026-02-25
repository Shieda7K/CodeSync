import 'package:flutter/material.dart'; // Widgets visuais do Google (Android style)
import 'package:provider/provider.dart'; // Biblioteca de gerenciamento de estado
import 'providers/conferencia_provider.dart'; // Nossa "memória" do app
import 'screens/login_screen.dart'; // A primeira tela que o usuário vê

// --- PONTO DE PARTIDA ---
// A função main() é a primeira coisa que o Dart executa ao abrir o app.
void main() {
  // runApp pega o Widget raiz (MyApp) e o "monta" na tela do celular.
  runApp(const MyApp());
}

// --- WIDGET RAIZ ---
// Este widget configura toda a estrutura global do aplicativo.
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    // 1. INJEÇÃO DE DEPENDÊNCIA (MultiProvider)
    // O MultiProvider fica no topo da árvore. Isso significa que QUALQUER widget
    // dentro do app (filhos, netos, bisnetos...) consegue acessar os providers declarados aqui.
    return MultiProvider(
      providers: [
        // Cria a instância do ConferenciaProvider.
        // O "create" é executado apenas uma vez. Essa instância fica viva na memória
        // enquanto o app estiver aberto, guardando o usuário logado e as notas.
        ChangeNotifierProvider(create: (_) => ConferenciaProvider()),
      ],

      // 2. REATIVIDADE GLOBAL (Consumer)
      // O Consumer "abraça" o MaterialApp. Por que?
      // Porque se o usuário mudar o tema (Dark/Light) lá nas configurações,
      // o Provider avisa este Consumer, que reconstrói o MaterialApp com as novas cores.
      child: Consumer<ConferenciaProvider>(
        builder: (context, provider, child) {
          return MaterialApp(
            // Título interno (usado no gerenciador de tarefas do Android)
            title: 'WMS ProdSync',

            // Remove aquela faixinha vermelha escrito "DEBUG" no canto da tela
            debugShowCheckedModeBanner: false,

            // --- CONFIGURAÇÃO DO TEMA CLARO (LIGHT MODE) ---
            theme: ThemeData(
              useMaterial3: true, // Ativa o novo design do Google (Material 3)

              // ColorScheme.fromSeed: O jeito moderno de criar temas.
              // Você escolhe uma cor semente (Azul) e o Flutter gera todas as outras
              // cores (botões, fundos, textos) combinando harmoniosamente.
              colorScheme: ColorScheme.fromSeed(
                seedColor: Colors.blue,
                brightness: Brightness.light, // Modo Claro
              ),

              // Personalização manual da Barra Superior (AppBar) para ser Azul com texto Branco
              appBarTheme: const AppBarTheme(
                backgroundColor: Colors.blue,
                foregroundColor: Colors.white,
              ),
            ),

            // --- CONFIGURAÇÃO DO TEMA ESCURO (DARK MODE) ---
            darkTheme: ThemeData(
              useMaterial3: true,

              // Gera uma paleta de cores escuras baseada no mesmo Azul
              colorScheme: ColorScheme.fromSeed(
                seedColor: Colors.blue,
                brightness: Brightness.dark, // Modo Escuro
              ),

              // Ajuste fino: Fundo das telas (Scaffold) será um cinza quase preto (900)
              // para ser confortável aos olhos à noite.
              scaffoldBackgroundColor: Colors.grey[900],
            ),

            // --- LÓGICA DE TROCA DE TEMA ---
            // Aqui o app decide qual dos dois temas acima usar.
            // Ele olha para a variável 'modoEscuro' dentro do nosso Provider.
            themeMode: provider.modoEscuro ? ThemeMode.dark : ThemeMode.light,

            // 3. ROTA INICIAL
            // Define qual é a primeira tela que aparece ao abrir o app.
            home: const LoginScreen(),
          );
        },
      ),
    );
  }
}
