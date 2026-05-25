const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { isValidEmail, isValidMozPhone } = require('../utils/validators');

const JWT_SECRET = process.env.JWT_SECRET || 'shalumoplaces_jwt_secret_key_2026';

class AuthService {
  // Register a client
  static async registerCliente({ nome, email, senha, telefone, foto_perfil }) {
    // Validation checks
    if (!nome || !email || !senha || !telefone) {
      throw new Error('Todos os campos obrigatórios devem ser preenchidos.');
    }

    if (!isValidEmail(email)) {
      throw new Error('Formato de e-mail inválido.');
    }

    if (!isValidMozPhone(telefone)) {
      throw new Error('Telefone inválido. Deve ser um número de Moçambique (+258).');
    }

    // Check if email already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new Error('Este e-mail já está sendo utilizado por outra conta.');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const senha_hash = await bcrypt.hash(senha, salt);

    // Format phone (add +258 prefix if missing)
    let formattedPhone = telefone.replace(/[\s\-\(\)]/g, '');
    if (!formattedPhone.startsWith('258') && !formattedPhone.startsWith('+258')) {
      formattedPhone = '+258' + formattedPhone;
    } else if (formattedPhone.startsWith('258')) {
      formattedPhone = '+' + formattedPhone;
    }

    // Create user
    const userId = await User.createClient({
      nome,
      email,
      senha_hash,
      telefone: formattedPhone,
      foto_perfil
    });

    return { id: userId, nome, email, tipo: 'cliente' };
  }

  // Register a provider
  static async registerPrestador({ nome, email, senha, telefone, foto_perfil, bio, categoria_principal }) {
    // Validation checks
    if (!nome || !email || !senha || !telefone || !categoria_principal) {
      throw new Error('Todos os campos obrigatórios devem ser preenchidos.');
    }

    if (!isValidEmail(email)) {
      throw new Error('Formato de e-mail inválido.');
    }

    if (!isValidMozPhone(telefone)) {
      throw new Error('Telefone inválido. Deve ser um número de Moçambique (+258).');
    }

    // Check if email already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new Error('Este e-mail já está sendo utilizado por outra conta.');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const senha_hash = await bcrypt.hash(senha, salt);

    // Format phone
    let formattedPhone = telefone.replace(/[\s\-\(\)]/g, '');
    if (!formattedPhone.startsWith('258') && !formattedPhone.startsWith('+258')) {
      formattedPhone = '+258' + formattedPhone;
    } else if (formattedPhone.startsWith('258')) {
      formattedPhone = '+' + formattedPhone;
    }

    // Create user and profile
    const userId = await User.createProvider({
      nome,
      email,
      senha_hash,
      telefone: formattedPhone,
      foto_perfil,
      bio,
      categoria_principal
    });

    return { id: userId, nome, email, tipo: 'prestador' };
  }

  // Universal Login
  static async login({ email, senha }) {
    if (!email || !senha) {
      throw new Error('E-mail e senha são obrigatórios.');
    }

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
      throw new Error('E-mail ou senha incorretos.');
    }

    // Verify status
    if (user.status === 'suspenso') {
      throw new Error('Esta conta está suspensa. Entre em contato com o administrador.');
    }

    // Compare password
    const match = await bcrypt.compare(senha, user.senha_hash);
    if (!match) {
      throw new Error('E-mail ou senha incorretos.');
    }

    // Generate JWT token
    const payload = {
      id: user.id,
      nome: user.nome,
      email: user.email,
      tipo: user.tipo,
      foto_perfil: user.foto_perfil
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

    // Determine dashboard redirect path
    let redirectPath = '/login';
    if (user.tipo === 'cliente') {
      redirectPath = '/painel-cliente';
    } else if (user.tipo === 'prestador') {
      redirectPath = '/painel-prestador';
    } else if (user.tipo === 'admin') {
      redirectPath = '/admin-dashboard';
    }

    return { token, user: payload, redirectPath };
  }
}

module.exports = AuthService;
