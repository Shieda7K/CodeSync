import 'package:http/http.dart' as http;
import 'dart:convert';

class ApiService {
  final String baseUrl = "http://192.168.1.5:3000"; // IP do Backend

  Future<Map<String, dynamic>> buscarNota(String numero) async {
    final response = await http.get(Uri.parse('$baseUrl/notas/$numero'));

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Falha ao carregar nota');
    }
  }
}
