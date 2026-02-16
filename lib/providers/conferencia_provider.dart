import 'package:flutter/material.dart';
import '../models/nota_fiscal.dart';

// O ChangeNotifier permite que outras partes do app "escutem" alterações nesta classe.
// É a base do gerenciamento de estado simples no Flutter.
class ConferenciaProvider with ChangeNotifier {
  // --- ESTADO (DADOS) ---
  User? _usuarioLogado; // Guarda o usuário atual (ou null se deslogado)
  List<NotaFiscal> _notasFiscais = []; // Lista das notas a serem conferidas
  NotaFiscal?
      _notaSelecionada; // A nota que o usuário está conferindo no momento

  // --- CONFIGURAÇÕES DE PREFERÊNCIA DO USUÁRIO ---
  // Variáveis para controlar o comportamento da UI/Hardware
  bool somAtivado = true;
  bool vibracaoAtivada = true;
  bool leituraContinua = false; // Se true, o scanner não fecha após ler um item
  bool modoEscuro = false; // Controle de tema Dark/Light

  // --- GETTERS ---
  // Expõem os dados privados (_) para serem lidos de fora, mas não modificados diretamente
  User? get usuarioLogado => _usuarioLogado;
  List<NotaFiscal> get notasFiscais => _notasFiscais;
  NotaFiscal? get notaSelecionada => _notaSelecionada;

  // --- MÉTODOS DE CONFIGURAÇÃO (ACTIONS) ---
  // Cada método altera uma variável e chama notifyListeners() para atualizar a tela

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

  // --- DADOS MOCKADOS (FALSOS) ---
  // Lista estática para simular um banco de dados de usuários
  final List<User> _usersMock = [
    User(
        name: "Pedro System",
        email: "admin@prodsync.com",
        password: "123",
        company: "Indústria Metal A",
        erpType: "PRODSYNC",
        themeColor: Colors.blue),
    User(
        name: "Sora Varejo",
        email: "admin@bling.com",
        password: "123",
        company: "Comércio Tech B",
        erpType: "BLING",
        themeColor: Colors.green),
  ];

  // --- AUTENTICAÇÃO ---

  // Simula uma requisição de API com delay de 1 segundo
  Future<bool> login(String email, String password) async {
    await Future.delayed(const Duration(seconds: 1));
    try {
      // Busca na lista mockada se o usuário existe
      _usuarioLogado = _usersMock
          .firstWhere((u) => u.email == email && u.password == password);

      // Se achou, carrega os dados iniciais do app
      _carregarNotasIniciais();
      notifyListeners(); // Avisa a tela de Login que deu certo e muda para Home
      return true;
    } catch (e) {
      return false; // Usuário não encontrado
    }
  }

  // Limpa os dados para sair do app
  void logout() {
    _usuarioLogado = null;
    _notasFiscais = [];
    notifyListeners();
  }

  // --- GERENCIAMENTO DE NOTAS FISCAIS ---

  // Cria dados falsos iniciais para popular a lista ao logar
  void _carregarNotasIniciais() {
    _notasFiscais = [
      NotaFiscal(
        id: "1",
        numero: "001.002.333",
        fornecedor: "Aços & Metais Ltda",
        transportadora: "TransRapido",
        data: DateTime.now(),
        itens: [
          ItemNota(
              codigoBarras: "789100",
              nomeProduto: "Chapa Inox",
              qtdEsperada: 10),
          ItemNota(
              codigoBarras: "789200",
              nomeProduto: "Parafuso M4",
              qtdEsperada: 500),
        ],
      )
    ];
  }

  // Simula o ato de "puxar da API" ou "sincronizar" novas notas
  Future<void> buscarNovasNotas() async {
    await Future.delayed(const Duration(seconds: 2)); // Delay visual

    // Cria uma nova nota
    final novaNota = NotaFiscal(
      id: "2",
      numero: "001.999.888",
      fornecedor: "Eletrônicos S.A.",
      transportadora: "LogBrasil",
      data: DateTime.now(),
      status: StatusNF.pendente,
      itens: [
        ItemNota(
            codigoBarras: "789300", nomeProduto: "Fone QCY", qtdEsperada: 20)
      ],
    );

    // Só adiciona se ela já não existir na lista (evita duplicatas)
    if (!_notasFiscais.any((n) => n.id == novaNota.id)) {
      _notasFiscais.add(novaNota);
      notifyListeners();
    }
  }

  // Define qual nota o usuário clicou para conferir
  void selecionarNota(NotaFiscal nota) {
    _notaSelecionada = nota;
    // Se a nota estava "pendente", muda para "conferindo" automaticamente
    if (_notaSelecionada!.status == StatusNF.pendente) {
      _notaSelecionada!.status = StatusNF.conferindo;
    }
    notifyListeners();
  }

  // --- LÓGICA DE CONFERÊNCIA (SCANNER) ---

  // Verifica se o código de barras lido existe dentro da nota selecionada
  ItemNota? validarProduto(String codigoLido) {
    if (_notaSelecionada == null) return null;
    try {
      return _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoLido);
    } catch (e) {
      return null; // Retorna null se o produto não estiver na nota (Erro de leitura)
    }
  }

  // Incrementa a quantidade conferida de um item específico
  void adicionarQuantidade(String codigoBarras, int qtd) {
    if (_notaSelecionada == null) return;

    // Encontra o item
    final item = _notaSelecionada!.itens
        .firstWhere((i) => i.codigoBarras == codigoBarras);

    // Soma a quantidade
    item.qtdConferida += qtd;

    // --- CORREÇÃO AQUI ---
    // Verifica se todos os itens da nota foram conferidos (regra de negócio da Model)
    // Adicionamos as chaves { } para corrigir o linter
    if (_notaSelecionada!.completa) {
      _notaSelecionada!.status = StatusNF.concluido;
    }

    notifyListeners(); // Atualiza a barra de progresso na tela
  }

  // Finaliza o processo, limpando a nota selecionada e voltando para a lista
  Future<void> finalizarConferencia() async {
    await Future.delayed(const Duration(seconds: 1));
    _notaSelecionada = null;
    notifyListeners();
  }
}
