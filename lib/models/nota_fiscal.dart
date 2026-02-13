import 'package:flutter/material.dart';

enum StatusNF { pendente, conferindo, concluido }

class User {
  final String name;
  final String email;
  final String password;
  final String company;
  final String erpType;
  final Color themeColor;

  User({
    required this.name,
    required this.email,
    required this.password,
    required this.company,
    required this.erpType,
    required this.themeColor,
  });
}

class ItemNota {
  final String codigoBarras;
  final String nomeProduto;
  final int qtdEsperada;
  int qtdConferida;

  ItemNota({
    required this.codigoBarras,
    required this.nomeProduto,
    required this.qtdEsperada,
    this.qtdConferida = 0,
  });

  bool get estaCompleto => qtdConferida >= qtdEsperada;
}

class NotaFiscal {
  final String id;
  final String numero;
  final String fornecedor;
  final String transportadora;
  final DateTime data;
  StatusNF status;
  final List<ItemNota> itens;

  NotaFiscal({
    required this.id,
    required this.numero,
    required this.fornecedor,
    required this.transportadora,
    required this.data,
    required this.itens,
    this.status = StatusNF.pendente,
  });

  int get totalItens => itens.fold(0, (sum, i) => sum + i.qtdEsperada);
  int get itensConferidos => itens.fold(0, (sum, i) => sum + i.qtdConferida);
  bool get completa => itens.every((i) => i.estaCompleto);
}
