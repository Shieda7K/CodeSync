import BlingService from '../services/BlingService.js';

export class NotaFiscalController {
  constructor(notaFiscalService) {
    this.notaFiscalService = notaFiscalService;
  }

  async listar(req, res) {
    try {
      const { status } = req.query;
      const notas = await this.notaFiscalService.listar(status);
      res.json(notas);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async salvarConferencia(req, res) {
    try {
      const { id } = req.params;
      const { status, itens } = req.body;
      const resultado = await this.notaFiscalService.processarConferencia(
        id,
        status,
        itens
      );
      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async sincronizarBling(req, res) {
    try {
      const { apiKey, userId } = req.body;
      if (!apiKey || !userId) {
        return res
          .status(400)
          .json({ error: 'apiKey e userId são obrigatórios' });
      }
      const resultado = await this.notaFiscalService.sincronizarNotasBling(
        userId,
        apiKey
      );
      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

export default NotaFiscalController;
