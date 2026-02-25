class EnvConfig {
  // Mude para 'true' quando gerar o APK para os amigos
  // Mude para 'false' quando estiver testando no seu PC
  static const bool isProduction = false;

  // URLs de Conexão
  static const String localUrl = "http://192.168.0.6:3000";
  static const String prodUrl = "https://backend-codesync.onrender.com";

  // A mágica acontece aqui:
  static String get baseUrl => isProduction ? prodUrl : localUrl;
}
