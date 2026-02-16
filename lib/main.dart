import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'providers/conferencia_provider.dart';
import 'screens/login_screen.dart';

// Ponto de entrada do aplicativo
void main() {
  // Inicializa o Widget raiz do aplicativo
  runApp(const MyApp());
}

// Widget Principal (Raiz)
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    // MultiProvider: Gerenciador de injeção de dependência.
    // Ele cria e fornece as instâncias dos Providers para toda a árvore de widgets abaixo dele.
    return MultiProvider(
      providers: [
        // Cria a instância única do ConferenciaProvider (Singleton no escopo do app)
        // Isso permite acessar os dados da conferência e configurações em qualquer tela.
        ChangeNotifierProvider(create: (_) => ConferenciaProvider()),
      ],
      // Consumer: Escuta mudanças no ConferenciaProvider.
      // Se algo mudar no provider (como o modoEscuro), este Builder roda de novo.
      child: Consumer<ConferenciaProvider>(
        builder: (context, provider, child) {
          return MaterialApp(
            title: 'WMS ProdSync',
            // Remove a faixa "DEBUG" do canto superior direito
            debugShowCheckedModeBanner: false,

            // --- TEMA CLARO (LIGHT) ---
            theme: ThemeData(
              useMaterial3: true, // Ativa o design Material 3 (padrão novo)
              // Define as cores baseadas em uma semente (Seed Color)
              colorScheme: ColorScheme.fromSeed(
                seedColor: Colors.blue,
                brightness: Brightness.light,
              ),
              // Ajusta a cor da AppBar para combinar com o tema
              appBarTheme: const AppBarTheme(
                backgroundColor: Colors.blue,
                foregroundColor: Colors.white,
              ),
            ),

            // --- TEMA ESCURO (DARK) ---
            darkTheme: ThemeData(
              useMaterial3: true,
              // Define cores escuras baseadas na mesma semente
              colorScheme: ColorScheme.fromSeed(
                seedColor: Colors.blue,
                brightness: Brightness.dark, // Importante: Define brilho escuro
              ),
              // Ajustes específicos para Dark Mode
              scaffoldBackgroundColor: Colors.grey[900], // Fundo cinza escuro
            ),

            // --- CONTROLE DE TEMA ---
            // O App decide qual tema usar (Light ou Dark) baseando-se na variável
            // 'modoEscuro' que está dentro do Provider.
            themeMode: provider.modoEscuro ? ThemeMode.dark : ThemeMode.light,

            // Tela inicial do aplicativo
            home: const LoginScreen(),
          );
        },
      ),
    );
  }
}
