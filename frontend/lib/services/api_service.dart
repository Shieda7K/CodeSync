import 'dart:convert'; // Biblioteca necessária para converter dados entre String (JSON) e Objetos Dart.
import 'package:http/http.dart'
    as http; // Pacote para realizar requisições web (GET, POST, etc).
import '../models/nota_fiscal.dart'; // Importa os modelos para transformar respostas da API em objetos de classe.
import '../config/env_config.dart';

class ApiService {
  // Define o endereço base do servidor.
  // Busca valor atual do baseURL de forma assíncrona, permitindo que o usuário tenha a opção de configurar uma URL personalizada (ex: Ngrok) sem precisar recompilar o app.
  Future<String> get baseUrl async => await EnvConfig.baseUrl;

  // String baseUrl = EnvConfig.baseUrl;

  // --- GERENCIADOR DE CABEÇALHOS (HEADERS) ---
  // Função interna para padronizar o envio de metadados em todas as requisições.
  Map<String, String> _headers(String? token) {
    return {
      "Content-Type":
          "application/json", // Informa ao servidor que estamos enviando dados no formato JSON.
      "Accept":
          "application/json", // Informa que o app espera receber JSON de volta.
      // Caso exista um token (após o login), ele é adicionado como um 'Bearer Token' para autenticação.
      if (token != null) "Authorization": "Bearer $token",
    };
  }

  // --- LOGIN ---
  // Envia as credenciais para a rota de autenticação do backend.
  Future<User> login(String email, String password) async {
    final urlAtiva = await baseUrl;

    final url = Uri.parse('$urlAtiva/auth/login');

    // Realiza uma requisição POST enviando o email e senha codificados em JSON.
    final response = await http.post(
      url,
      headers: _headers(null), // Login não requer token inicial.
      body: jsonEncode({"email": email, "password": password}),
    );

    // Se o servidor retornar 200 (Sucesso), decodifica o corpo da resposta em um objeto User.
    if (response.statusCode == 200) {
      return User.fromJson(jsonDecode(response.body));
    } else {
      // Caso contrário, interrompe a execução com uma mensagem de erro detalhada.
      throw Exception('Falha no login: ${response.body}');
    }
  }

  // --- BUSCAR NOTAS PENDENTES ---
  // Obtém a lista de notas que ainda precisam de conferência.
  Future<List<NotaFiscal>> getNotas(String token) async {
    // Rota filtrada por notas com status 'pendente'.
    final urlAtiva = await baseUrl;
    final url = Uri.parse('$urlAtiva/notas?status=pendente');

    // Realiza uma requisição GET autenticada pelo token JWT.
    final response = await http.get(url, headers: _headers(token));

    if (response.statusCode == 200) {
      // O servidor retorna uma lista de objetos; mapeamos cada um para o modelo NotaFiscal.
      List<dynamic> body = jsonDecode(response.body);
      return body.map((json) => NotaFiscal.fromJson(json)).toList();
    } else {
      throw Exception('Erro ao buscar notas');
    }
  }

  // --- SINCRONIZAR BLING ---
  // Solicita ao backend que busque notas fiscais do Bling ERP.
  Future<Map<String, dynamic>> sincronizarBling(
      String token, String apiKey, String userId) async {
    final urlAtiva = await baseUrl;
    final url = Uri.parse('$urlAtiva/notas/sincronizar');

    final response = await http.post(
      url,
      headers: _headers(token),
      body: jsonEncode({"apiKey": apiKey, "userId": userId}),
    );

    if (response.statusCode == 200 || response.statusCode == 201) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Erro ao sincronizar com Bling: ${response.body}');
    }
  }

  // --- FINALIZAR CONFERÊNCIA (SINCRONIZAÇÃO) ---
  // Envia os resultados da contagem de produtos de volta para o servidor para atualizar o ERP.
  Future<bool> enviarConferencia(String token, NotaFiscal nota) async {
    final urlAtiva = await baseUrl;
    // A rota utiliza o ID da nota selecionada para a atualização.
    final url = Uri.parse('$urlAtiva/notas/${nota.id}/conferencia');

    // Converte a lista de itens da nota em uma lista de mapas JSON (usando o método toJson da Model).
    // Isso envia apenas o essencial: código de barras e quantidade conferida.
    List<Map<String, dynamic>> itensConferidos =
        nota.itens.map((i) => i.toJson()).toList();

    // Envia o status final e os itens processados via POST.
    final response = await http.post(
      url,
      headers: _headers(token),
      body: jsonEncode({"status": "concluido", "itens": itensConferidos}),
    );

    // Retorna verdadeiro se o servidor confirmar a criação/atualização (200 ou 201).
    return response.statusCode == 200 || response.statusCode == 201;
  }
}
