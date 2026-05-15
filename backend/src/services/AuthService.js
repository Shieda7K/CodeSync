export class AuthService {
  constructor(usuarioRepo) {
    this.usuarioRepo = usuarioRepo;
  }

  async login(email, password) {
    const usuario = await this.usuarioRepo.buscarPorEmail(email);
    
    // Por enquanto validação simples, depois usaremos Bcrypt
    if (!usuario || usuario.password !== password) {
      throw new Error("Credenciais inválidas");
    }

    return usuario;
  }
}