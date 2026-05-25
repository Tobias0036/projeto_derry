const db = require('../config/db');

class User {
  // Find user by email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows[0] || null;
  }

  // Find user by ID (along with provider profile details if applicable)
  static async findById(id) {
    const query = `
      SELECT u.*, p.bio, p.categoria_principal
      FROM users u
      LEFT JOIN provider_profiles p ON u.id = p.user_id
      WHERE u.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows[0] || null;
  }

  // Create a client user
  static async createClient({ nome, email, senha_hash, telefone, foto_perfil }) {
    const query = `
      INSERT INTO users (nome, email, senha_hash, telefone, tipo, status, foto_perfil)
      VALUES (?, ?, ?, ?, 'cliente', 'ativo', ?)
    `;
    const [result] = await db.execute(query, [nome, email, senha_hash, telefone, foto_perfil || null]);
    return result.insertId;
  }

  // Create a provider user (uses transaction to write to both users and provider_profiles)
  static async createProvider({ nome, email, senha_hash, telefone, foto_perfil, bio, categoria_principal }) {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      // Insert user
      const userQuery = `
        INSERT INTO users (nome, email, senha_hash, telefone, tipo, status, foto_perfil)
        VALUES (?, ?, ?, ?, 'prestador', 'ativo', ?)
      `;
      const [userResult] = await conn.execute(userQuery, [
        nome,
        email,
        senha_hash,
        telefone,
        foto_perfil || null
      ]);
      const userId = userResult.insertId;

      // Insert profile details
      const profileQuery = `
        INSERT INTO provider_profiles (user_id, bio, categoria_principal)
        VALUES (?, ?, ?)
      `;
      await conn.execute(profileQuery, [
        userId,
        bio || '',
        categoria_principal || ''
      ]);

      await conn.commit();
      return userId;
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }

  // Get user profile updates
  static async updateProfile(id, { nome, telefone, foto_perfil }) {
    let query = 'UPDATE users SET nome = ?, telefone = ?';
    const params = [nome, telefone];

    if (foto_perfil) {
      query += ', foto_perfil = ?';
      params.push(foto_perfil);
    }

    query += ' WHERE id = ?';
    params.push(id);

    const [result] = await db.execute(query, params);
    return result.affectedRows > 0;
  }

  // Update provider details
  static async updateProviderProfile(userId, { bio, categoria_principal }) {
    const query = `
      INSERT INTO provider_profiles (user_id, bio, categoria_principal)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE bio = VALUES(bio), categoria_principal = VALUES(categoria_principal)
    `;
    const [result] = await db.execute(query, [userId, bio, categoria_principal]);
    return result.affectedRows > 0;
  }

  // Update user status
  static async updateStatus(id, status) {
    const query = 'UPDATE users SET status = ? WHERE id = ?';
    const [result] = await db.execute(query, [status, id]);
    return result.affectedRows > 0;
  }

  // Delete user permanently
  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await db.execute(query, [id]);
    return result.affectedRows > 0;
  }
}

module.exports = User;
