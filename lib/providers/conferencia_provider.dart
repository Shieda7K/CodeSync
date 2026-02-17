import 'package:flutter/material.dart';
import '../models/nota_fiscal.dart';
import '../services/api_service.dart';

// A classe utiliza o mixin 'with ChangeNotifier' para permitir que widgets
// se inscrevam e escutem notificações de mudanças através do comando 'notifyListeners()'.
class ConferenciaProvider with ChangeNotifier {
  // Instância do serviço que realiza as chamadas HTTP para o seu backend Node.js.
  final ApiService _api = ApiService();

  // --- ESTADO PRIVADO ---
  // Variáveis prefixadas com '_' são privadas para evitar modificações externas sem controle.
  User?
      _usuarioLogado; // Armazena os dados do usuário e o token JWT após o login.
  List<NotaFiscal> _notasFiscais = []; // Lista de notas vindas do servidor.
  NotaFiscal?
      _notaSelecionada; // A nota fiscal que está sendo conferida no momento.

  // --- PREFERÊNCIAS DO USUÁRIO ---
  // Configurações de hardware e interface que persistem durante a sessão.
  bool somAtivado = true;
  bool vibracaoAtivada = true;
  bool leituraContinua =
      false; // Define se o scanner bipa sucessivamente ou abre popups.
  bool modoEscuro = false;

  // --- GETTERS ---
  // Fornecem acesso apenas de leitura para as variáveis privadas.
  User? get usuarioLogado => _usuarioLogado;
  List<NotaFiscal> get notasFiscais => _notasFiscais;
  NotaFiscal? get notaSelecionada => _notaSelecionada;

  // --- MÉTODOS DE ALTERAÇÃO DE PREFERÊNCIAS ---
  // Cada método altera o valor e notifica os widgets ouvintes para redesenharem.
  void toggleSom(bool valor) {
    somAtivado = valor;
    notifyListeners();
  }

  void toggleVibracao(bool valor) {
    vibracaoAtivada = valor;
    notifyListeners();
  }

  void toggleLeituraContinua(bool valor) {
    leituraContinua = valor;
    notifyListeners();
  }

  void toggleModoEscuro(bool valor) {
    modoEscuro = valor;
    notifyListeners();
  }

  // --- AUTENTICAÇÃO ---
  // Realiza o login através da API. Em caso de sucesso, já busca as notas pendentes.
  Future<bool> login(String email, String password) async {
    try {
      _usuarioLogado = await _api.login(email, password);
      await buscarNovasNotas(); // Sincroniza dados logo após o acesso.
      notifyListeners();
      return true;
    } catch (e) {
      debugPrint(
          "Erro login: $e"); // Log de erro visível apenas no console de desenvolvimento.
      return false;
    }
  }

  // Limpa o estado global ao sair do aplicativo.
  void logout() {
    _usuarioLogado = null;
    _notasFiscais = [];
    notifyListeners();
  }

  // --- GERENCIAMENTO DE DADOS ---
  // Busca a lista de notas fiscais usando o token de autenticação do usuário.
  Future<void> buscarNovasNotas() async {
    if (_usuarioLogado == null) return;
    try {
      _notasFiscais = await _api.getNotas(_usuarioLogado!.token);
      notifyListeners();
    } catch (e) {
      debugPrint("Erro ao buscar notas: $e");
    }
  }

  // Define qual nota será visualizada na tela de conferência.
  void selecionarNota(NotaFiscal nota) {
    _notaSelecionada = nota;
    // Se a nota estiver 'pendente', altera o status localmente para 'conferindo'.
    if (_notaSelecionada!.status == StatusNF.pendente) {
      _notaSelecionada!.status = StatusNF.conferindo;
    }
    notifyListeners();
  }

  // Busca um item específico dentro da nota selecionada através do código de barras.
  ItemNota? validarProduto(String codigoLido) {
    if (_notaSelecionada == null) return null;
    try {
      return _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoLido);
    } catch (e) {
      return null; // Retorna null caso o código bipado não pertença à nota.
    }
  }

  // --- LÓGICA DE CONFERÊNCIA E INTEGRIDADE ---
  // Valida e incrementa a quantidade conferida de um produto.
  // Retorna uma mensagem de erro em String ou 'null' em caso de sucesso.
  String? adicionarQuantidade(String codigoBarras, int qtd) {
    if (_notaSelecionada == null) return "Nenhuma nota selecionada.";

    try {
      final item = _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoBarras);

      // REGRA DE SEGURANÇA: Bloqueia a entrada de quantidades superiores ao esperado.
      if (item.qtdConferida + qtd > item.qtdEsperada) {
        return "Erro: Quantidade excede o total esperado! (Máx: ${item.qtdEsperada})";
      }

      // Incrementa a quantidade conferida localmente.
      item.qtdConferida += qtd;

      // Verifica se todos os itens foram conferidos para mudar o status da nota.
      if (_notaSelecionada!.completa) {
        _notaSelecionada!.status = StatusNF.concluido;
      }

      notifyListeners();
      return null; // Sucesso na operação.
    } catch (e) {
      return "Produto não encontrado na lista.";
    }
  }

  // Envia os dados finais da conferência para o backend.
  Future<void> finalizarConferencia() async {
    if (_notaSelecionada == null || _usuarioLogado == null) return;

    try {
      bool sucesso = await _api.enviarConferencia(
          _usuarioLogado!.token, _notaSelecionada!);

      if (sucesso) {
        // Se a API confirmar o recebimento, remove a nota da lista local.
        _notasFiscais.removeWhere((n) => n.id == _notaSelecionada!.id);
        _notaSelecionada = null;
        notifyListeners();
      } else {
        debugPrint("Erro ao enviar conferência: Falha na API");
      }
    } catch (e) {
      debugPrint("Erro de rede: $e");
    }
  }
}
