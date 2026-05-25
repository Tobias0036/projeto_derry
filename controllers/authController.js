const AuthService = require('../services/authService');

class AuthController {
  // Register client
  static async registerCliente(req, res, next) {
    try {
      const { nome, email, senha, telefone } = req.body;
      
      // Get uploaded filename if any
      const foto_perfil = req.file ? `/uploads/profiles/${req.file.filename}` : null;

      const user = await AuthService.registerCliente({
        nome,
        email,
        senha,
        telefone,
        foto_perfil
      });

      res.status(201).json({
        success: true,
        message: 'Cadastro de cliente realizado com sucesso!',
        data: user
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  }

  // Register provider
  static async registerPrestador(req, res, next) {
    try {
      const { nome, email, senha, telefone, bio, categoria_principal, outro_categoria } = req.body;

      const foto_perfil = req.file ? `/uploads/profiles/${req.file.filename}` : null;

      // Handle 'outro' category if specified
      let finalCategory = categoria_principal;
      if (categoria_principal === 'outro' && outro_categoria) {
        finalCategory = outro_categoria;
      }

      const user = await AuthService.registerPrestador({
        nome,
        email,
        senha,
        telefone,
        foto_perfil,
        bio,
        categoria_principal: finalCategory
      });

      res.status(201).json({
        success: true,
        message: 'Cadastro de prestador realizado com sucesso!',
        data: user
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  }

  // Universal Login
  static async login(req, res, next) {
    try {
      const { email, senha } = req.body;

      const { token, user, redirectPath } = await AuthService.login({ email, senha });

      // Set cookie containing the JWT token
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
      });

      res.status(200).json({
        success: true,
        message: `Bem-vindo, ${user.nome}!`,
        data: {
          user,
          redirectPath
        }
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  }

  // Logout
  static async logout(req, res, next) {
    res.clearCookie('token');
    res.status(200).json({
      success: true,
      message: 'Sessão encerrada com sucesso!'
    });
  }
}

module.exports = AuthController;
