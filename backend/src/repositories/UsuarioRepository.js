export class UsuarioRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async buscarPorEmail(email) {
    return await this.prisma.user.findUnique({ where: { email } });
  }

  async findById(id) {
    return await this.prisma.user.findUnique({ where: { id: Number(id) } });
  }
}