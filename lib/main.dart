import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

// Importa os arquivos que você já criou nas outras pastas
import 'providers/conferencia_provider.dart';
import 'screens/conferencia_screen.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      // AQUI é onde a mágica acontece:
      // Disponibilizamos o 'ConferenciaProvider' para o app inteiro.
      providers: [ChangeNotifierProvider(create: (_) => ConferenciaProvider())],
      child: MaterialApp(
        title: 'WMS Conferência',
        debugShowCheckedModeBanner: false, // Tira a faixinha "Debug" do canto
        theme: ThemeData(
          primarySwatch: Colors.blue,
          useMaterial3: true, // Deixa com visual mais moderno (Android 12+)
        ),
        // Define qual é a primeira tela que o usuário vê
        home: ConferenciaScreen(),
      ),
    );
  }
}
