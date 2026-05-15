import 'package:flutter/material.dart';

// --- ENUMERAÇÃO DE STATUS ---
// Define os estados fixos que uma Nota Fiscal pode assumir no sistema.
enum StatusNF { pendente, conferindo, concluido }

// --- CLASSE DE USUÁRIO ---
// Representa o operador logado no sistema.
class User {
  final String id; // Identificador único do banco de dados (Node.js)
  final String name; // Nome completo do usuário
  final String email; // Email utilizado para login
  final String token; // Token JWT para autenticar as requisições na API
  final String company; // Nome da empresa associada ao usuário
  final String erpType; // Nome do ERP (ex: Prodsync, Bling) para exibição na UI
  final Color themeColor; // Cor de destaque baseada na preferência do usuário

  User({
    required this.id,
    required this.name,
    required this.email,
    required this.token,
    required this.company,
    required this.erpType,
    required this.themeColor,
  });

  // Construtor 'factory' para transformar o mapa JSON vindo do Node.js em um objeto User.
  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'].toString(), // Garante que o ID seja String
      name: json['name'] ?? 'Usuário',
      email: json['email'] ?? '',
      token: json['token'] ?? '',
      company: json['company'] ?? 'Empresa Padrão',
      erpType: json['erpType'] ?? 'PRODSYNC',
      themeColor: _mapColor(json[
          'color']), // Converte o texto da cor para um objeto Color do Flutter
    );
  }

  // Função auxiliar para converter strings (ex: 'green') vindas do servidor em cores do sistema.
  static Color _mapColor(String? colorName) {
    switch (colorName) {
      case 'green':
        return Colors.green;
      case 'orange':
        return Colors.orange;
      case 'red':
        return Colors.red;
      default:
        return Colors.blue;
    }
  }
}

// --- CLASSE DE ITEM DA NOTA ---
// Representa cada produto individual dentro de uma Nota Fiscal.
class ItemNota {
  final String codigoBarras; // EAN ou SKU usado para o bip do scanner
  final String nomeProduto; // Descrição do produto
  final int qtdEsperada; // Quantidade total informada na nota fiscal (XML)
  int qtdConferida; // Quantidade que o usuário já bipou (variável)

  ItemNota({
    required this.codigoBarras,
    required this.nomeProduto,
    required this.qtdEsperada,
    this.qtdConferida = 0, // Inicia sempre em zero na conferência
  });

  // Getter para verificar rapidamente se o item foi totalmente bipado.
  bool get estaCompleto => qtdConferida >= qtdEsperada;

  // Transforma o JSON do backend em um objeto ItemNota.
  factory ItemNota.fromJson(Map<String, dynamic> json) {
    return ItemNota(
      codigoBarras: json['ean'] ?? json['codigo'] ?? '',
      nomeProduto: json['nome'] ?? json['descricao'] ?? 'Produto sem nome',

      // CORREÇÃO: Agora o Flutter vai procurar o nome exato que vem do Node.js
      qtdEsperada: json['qtd_esperada'] ?? json['quantidade'] ?? 0,
      qtdConferida: json['qtd_conferida'] ?? json['conferido'] ?? 0,
    );
  }

  // Converte o objeto de volta para JSON para enviar a conferência para o servidor.
  Map<String, dynamic> toJson() {
    return {
      'codigo': codigoBarras,
      'qtd_conferida': qtdConferida,
    };
  }
}

// --- CLASSE DA NOTA FISCAL ---
// Representa o documento completo com cabeçalho e lista de itens.
class NotaFiscal {
  final String id; // ID da nota no banco de dados
  final String numero; // Número da nota (ex: 000.123)
  final String fornecedor; // Nome da empresa que vendeu os produtos
  final String transportadora; // Empresa responsável pela entrega
  final DateTime data; // Data de emissão da nota
  StatusNF status; // Estado atual (pendente, conferindo ou concluído)
  final List<ItemNota> itens; // Lista de produtos contidos nesta nota

  NotaFiscal({
    required this.id,
    required this.numero,
    required this.fornecedor,
    required this.transportadora,
    required this.data,
    required this.itens,
    this.status = StatusNF.pendente,
  });

  // Propriedades calculadas (Getters) para facilitar a UI:

  // Soma a quantidade total esperada de todos os itens.
  int get totalItens => itens.fold(0, (sum, i) => sum + i.qtdEsperada);

  // Soma a quantidade total que já foi bipada.
  int get itensConferidos => itens.fold(0, (sum, i) => sum + i.qtdConferida);

  // Verifica se todos os itens da lista estão com status 'estaCompleto'.
  bool get completa => itens.every((i) => i.estaCompleto);

  // Transforma o JSON complexo (com lista aninhada) em um objeto NotaFiscal.
  factory NotaFiscal.fromJson(Map<String, dynamic> json) {
    var listaItens = (json['itens'] as List?) ?? [];
    // Mapeia a lista dinâmica do JSON para uma lista de objetos ItemNota.
    List<ItemNota> itensConvertidos =
        listaItens.map((i) => ItemNota.fromJson(i)).toList();

    return NotaFiscal(
      id: json['id'].toString(),
      numero: json['numero'] ?? '000',
      fornecedor: json['fornecedor'] ?? 'Desconhecido',
      transportadora: json['transportadora'] ?? 'Própria',
      data: DateTime.parse(
          json['data_emissao'] ?? DateTime.now().toIso8601String()),
      status: _mapStatus(json['status']),
      itens: itensConvertidos,
    );
  }

  // Converte a String de status vinda do banco em nossa Enumeração do Flutter.
  static StatusNF _mapStatus(String? status) {
    switch (status?.toLowerCase()) {
      case 'concluido':
        return StatusNF.concluido;
      case 'conferindo':
        return StatusNF.conferindo;
      default:
        return StatusNF.pendente;
    }
  }
}
