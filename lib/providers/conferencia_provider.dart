import 'package:flutter/material.dart';
import '../models/nota_fiscal.dart';

class ConferenciaProvider with ChangeNotifier {
  User? _usuarioLogado;
  List<NotaFiscal> _notasFiscais = [];
  NotaFiscal? _notaSelecionada;

  User? get usuarioLogado => _usuarioLogado;
  List<NotaFiscal> get notasFiscais => _notasFiscais;
  NotaFiscal? get notaSelecionada => _notaSelecionada;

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

  Future<bool> login(String email, String password) async {
    await Future.delayed(const Duration(seconds: 1));
    try {
      _usuarioLogado = _usersMock
          .firstWhere((u) => u.email == email && u.password == password);

      _carregarNotasIniciais();
      notifyListeners();
      return true;
    } catch (e) {
      return false;
    }
  }

  void logout() {
    _usuarioLogado = null;
    _notasFiscais = [];
    notifyListeners();
  }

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
              codigoBarras: "9788573516975",
              nomeProduto: "One Piece",
              qtdEsperada: 500),
        ],
      )
    ];
  }

  Future<void> buscarNovasNotas() async {
    await Future.delayed(const Duration(seconds: 2));
    final novaNota = NotaFiscal(
      id: "2",
      numero: "001.999.888",
      fornecedor: "Eletrônicos S.A.",
      transportadora: "LogBrasil",
      data: DateTime.now(),
      status: StatusNF.pendente,
      itens: [
        ItemNota(
            codigoBarras: "789300", nomeProduto: "Fone QCY", qtdEsperada: 20),
      ],
    );

    if (!_notasFiscais.any((n) => n.id == novaNota.id)) {
      _notasFiscais.add(novaNota);
      notifyListeners();
    }
  }

  void selecionarNota(NotaFiscal nota) {
    _notaSelecionada = nota;
    if (_notaSelecionada!.status == StatusNF.pendente) {
      _notaSelecionada!.status = StatusNF.conferindo;
    }
    notifyListeners();
  }

  ItemNota? validarProduto(String codigoLido) {
    if (_notaSelecionada == null) return null;
    try {
      return _notaSelecionada!.itens
          .firstWhere((i) => i.codigoBarras == codigoLido);
    } catch (e) {
      return null;
    }
  }

  void adicionarQuantidade(String codigoBarras, int qtd) {
    if (_notaSelecionada == null) return;

    final item = _notaSelecionada!.itens
        .firstWhere((i) => i.codigoBarras == codigoBarras);
    item.qtdConferida += qtd;

    if (_notaSelecionada!.completa) {
      _notaSelecionada!.status = StatusNF.concluido;
    }

    notifyListeners();
  }

  Future<void> finalizarConferencia() async {
    await Future.delayed(const Duration(seconds: 1));
    _notaSelecionada = null;
    notifyListeners();
  }
}
