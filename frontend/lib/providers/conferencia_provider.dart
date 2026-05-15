import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart'; // Importe essencial para salvar dados no celular
import '../models/nota_fiscal.dart';
import '../services/api_service.dart';

// Mixin ChangeNotifier: Permite que esta classe avise as telas quando algo mudar (notifyListeners)
class ConferenciaProvider with ChangeNotifier {
  final ApiService _api = ApiService(); // Conexão com o Backend

  // --- ESTADO (DADOS) ---
  User? _usuarioLogado; // Quem está usando o app?
  List<NotaFiscal> _notasFiscais = []; // Lista de notas baixadas
  NotaFiscal? _notaSelecionada; // Qual nota estamos conferindo agora?

  // --- PREFERÊNCIAS DO USUÁRIO ---
  // Variáveis que controlam o comportamento do app.
  // Elas iniciam com valores padrão, mas o Construtor vai tentar carregar os salvos logo em seguida.
  bool somAtivado = true;
  bool vibracaoAtivada = true;
  bool leituraContinua =
      false; // Se true, bipa direto. Se false, abre popup de qtd.
  bool modoEscuro = false; // Tema Light ou Dark

  // Getters para acessar as variáveis privadas de fora da classe
  User? get usuarioLogado => _usuarioLogado;
  List<NotaFiscal> get notasFiscais => _notasFiscais;
  NotaFiscal? get notaSelecionada => _notaSelecionada;

  // --- CONSTRUTOR ---
  // É executado IMEDIATAMENTE quando o app abre (no main.dart).
  ConferenciaProvider() {
    _carregarPreferencias(); // Chama a função que busca os dados salvos no disco.
  }

  // --- CARREGAR DADOS DO DISCO ---
  Future<void> _carregarPreferencias() async {
    // Obtém acesso ao armazenamento local do celular
    final prefs = await SharedPreferences.getInstance();

    // Tenta ler as chaves. Se não existir (primeira vez que abre o app), usa o valor depois do '??'.
    somAtivado = prefs.getBool('somAtivado') ?? true;
    vibracaoAtivada = prefs.getBool('vibracaoAtivada') ?? true;
    leituraContinua = prefs.getBool('leituraContinua') ?? false;
    modoEscuro = prefs.getBool('modoEscuro') ?? false;

    // Avisa o app inteiro (especialmente o main.dart para o tema) que os dados chegaram.
    notifyListeners();
  }

  // --- MÉTODOS DE TOGGLE (Alterar e Salvar) ---
  // Cada um desses métodos faz 3 coisas:
  // 1. Atualiza a variável na memória.
  // 2. Avisa a tela para mudar o switch visualmente (notifyListeners).
  // 3. Salva no disco (SharedPreferences) para lembrar depois.

  void toggleSom(bool valor) async {
    somAtivado = valor;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    prefs.setBool('somAtivado', valor);
  }

  void toggleVibracao(bool valor) async {
    vibracaoAtivada = valor;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    prefs.setBool('vibracaoAtivada', valor);
  }

  void toggleLeituraContinua(bool valor) async {
    leituraContinua = valor;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    prefs.setBool('leituraContinua', valor);
  }

  void toggleModoEscuro(bool valor) async {
    modoEscuro = valor;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    prefs.setBool('modoEscuro', valor);
  }

  // --- LÓGICA DE NEGÓCIO (LOGIN/API) ---

  Future<bool> login(String email, String password) async {
    try {
      // Tenta logar na API
      _usuarioLogado = await _api.login(email, password);
      // Se der certo, já puxa as notas pendentes
      await buscarNovasNotas();
      notifyListeners(); // Atualiza a tela para sair do loading e ir pra Home
      return true;
    } catch (e) {
      debugPrint("Erro login: $e");
      return false;
    }
  }

  void logout() {
    _usuarioLogado = null;
    _notasFiscais = [];
    // Nota: Não limpamos as preferências (tema, som) no logout,
    // pois é chato pro usuário ter que configurar de novo.
    notifyListeners();
  }

  Future<void> buscarNovasNotas() async {
    if (_usuarioLogado == null) return;
    try {
      _notasFiscais = await _api.getNotas(_usuarioLogado!.token);
      notifyListeners(); // Atualiza a lista na Home
    } catch (e) {
      debugPrint("Erro ao buscar notas: $e");
    }
  }

  // Define qual nota o usuário clicou para conferir
  void selecionarNota(NotaFiscal nota) {
    _notaSelecionada = nota;
    // Se a nota estava "Pendente", muda visualmente para "Conferindo" (amarelo)
    if (_notaSelecionada!.status == StatusNF.pendente) {
      _notaSelecionada!.status = StatusNF.conferindo;
    }
    notifyListeners();
  }

  // Helper para encontrar um produto pelo código de barras
  ItemNota? validarProduto(String codigoLido) {
    if (_notaSelecionada == null) return null;
    try {
      // Procura na lista de itens da nota selecionada
      return _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoLido);
    } catch (e) {
      return null; // Retorna null se o produto não estiver na nota
    }
  }

  // --- CORE DA CONFERÊNCIA ---
  // Tenta adicionar qtd ao produto. Retorna String com erro ou null se sucesso.
  String? adicionarQuantidade(String codigoBarras, int qtd) {
    if (_notaSelecionada == null) return "Nenhuma nota selecionada.";

    try {
      final item = _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoBarras);

      // REGRA DE NEGÓCIO: Validação de excesso
      if (item.qtdConferida + qtd > item.qtdEsperada) {
        return "Erro: Quantidade excede o total esperado! (Máx: ${item.qtdEsperada})";
      }

      // Adiciona a quantidade
      item.qtdConferida += qtd;

      // Verifica se a nota inteira foi finalizada (todos os itens completos)
      if (_notaSelecionada!.completa) {
        _notaSelecionada!.status = StatusNF.concluido;
      }

      notifyListeners(); // Atualiza a barra de progresso e a lista na tela
      return null; // Null significa "Sucesso, sem erro"
    } catch (e) {
      return "Produto não encontrado na lista.";
    }
  }

  // Sincroniza notas fiscais do Bling ERP
  Future<String?> sincronizarBling(String apiKey) async {
    if (_usuarioLogado == null) return "Usuario nao logado";

    try {
      final resultado = await _api.sincronizarBling(
        _usuarioLogado!.token,
        apiKey,
        _usuarioLogado!.id,
      );
      // Apos sincronizar, atualiza a lista de notas
      await buscarNovasNotas();
      return resultado['message'] as String?;
    } catch (e) {
      debugPrint("Erro ao sincronizar Bling: $e");
      return e.toString();
    }
  }

  // Envia os dados para o servidor Node.js
  Future<void> finalizarConferencia() async {
    if (_notaSelecionada == null || _usuarioLogado == null) return;

    try {
      bool sucesso = await _api.enviarConferencia(
          _usuarioLogado!.token, _notaSelecionada!);

      if (sucesso) {
        // Remove a nota da lista local, pois ela não está mais "pendente"
        _notasFiscais.removeWhere((n) => n.id == _notaSelecionada!.id);
        _notaSelecionada = null;
        notifyListeners(); // Atualiza a Home (a nota some da lista)
      } else {
        debugPrint("Erro ao enviar conferência: Falha na API");
      }
    } catch (e) {
      debugPrint("Erro de rede: $e");
    }
  }
}
