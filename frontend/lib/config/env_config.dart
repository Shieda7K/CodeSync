import 'package:shared_preferences/shared_preferences.dart';

class EnvConfig {
  static const bool isProduction = false;

  // Suas URLs originais
  static const String localUrl = "http://localhost:3000";
  static const String prodUrl =
      "https://holy-phyllis-uniso-9c3bb2da.koyeb.app/";

  // Chave para o SharedPreferences
  static const String _customUrlKey = "user_backend_url";

  // A "Mágica" agora é assíncrona
  static Future<String> get baseUrl async {
    final prefs = await SharedPreferences.getInstance();
    final customUrl = prefs.getString(_customUrlKey);

    // 1. Se você digitou uma URL no app (ex: Ngrok), ela manda em tudo
    if (customUrl != null && customUrl.isNotEmpty) {
      return customUrl;
    }

    // 2. Se não tem URL manual, volta para a sua lógica original
    return isProduction ? prodUrl : localUrl;
  }

  // Função para você usar no Dialog de configuração
  static Future<void> saveCustomUrl(String url) async {
    final prefs = await SharedPreferences.getInstance();
    String cleanUrl = url.trim();
    if (cleanUrl.endsWith('/')) {
      cleanUrl = cleanUrl.substring(0, cleanUrl.length - 1);
    }
    await prefs.setString(_customUrlKey, cleanUrl);
  }
}
