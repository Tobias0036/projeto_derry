-- =============================================================
-- SHALUMOPLACE DATABASE - Schema Completo
-- =============================================================

CREATE DATABASE IF NOT EXISTS shalumoplace_db;
USE shalumoplace_db;

-- Tabela Central de Usuários (Clientes, Prestadores e Admins)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    tipo ENUM('cliente', 'prestador', 'admin') NOT NULL,
    status ENUM('ativo', 'suspenso', 'pendente') DEFAULT 'ativo',
    foto_perfil TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Dados específicos do Prestador
CREATE TABLE IF NOT EXISTS provider_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    bio TEXT,
    categoria_principal VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de Serviços oferecidos pelos Prestadores
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    provider_id INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    local VARCHAR(100) NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    dias_disponiveis VARCHAR(255) NOT NULL,
    status ENUM('pendente', 'aprovado', 'rejeitado') DEFAULT 'pendente',
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Portfólio dos Prestadores
CREATE TABLE IF NOT EXISTS portfolios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    provider_id INT NOT NULL,
    imagem_url TEXT NOT NULL,
    descricao TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Solicitações de Serviços (Orçamentos/Agendamentos)
CREATE TABLE IF NOT EXISTS requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    service_id INT NOT NULL,
    descricao_adicional TEXT,
    local_execucao VARCHAR(100) NOT NULL,
    data_preferida DATE NOT NULL,
    status ENUM('pendente', 'concluido', 'cancelado') DEFAULT 'pendente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES users(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);

-- Pagamentos
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    request_id INT NOT NULL UNIQUE,
    metodo ENUM('mpesa', 'emola') NOT NULL,
    telefone_pagamento VARCHAR(20) NOT NULL,
    valor_total DECIMAL(10, 2) NOT NULL,
    comissao_plataforma DECIMAL(10, 2) NOT NULL,
    status ENUM('processando', 'confirmado', 'falho') DEFAULT 'confirmado',
    data_pagamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES requests(id)
);

-- Mensagens do Chat
CREATE TABLE IF NOT EXISTS chat_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    remetente_id INT NOT NULL,
    destinatario_id INT NOT NULL,
    texto TEXT NOT NULL,
    lida TINYINT(1) DEFAULT 0,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (remetente_id) REFERENCES users(id),
    FOREIGN KEY (destinatario_id) REFERENCES users(id)
);

-- Banners da Plataforma (Conteúdo gerenciado pelo Admin)
CREATE TABLE IF NOT EXISTS banners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    imagem_url TEXT NOT NULL,
    titulo VARCHAR(150),
    ativo TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Configurações do Sistema
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chave VARCHAR(100) NOT NULL UNIQUE,
    valor TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Inserir configurações padrão
INSERT IGNORE INTO settings (chave, valor) VALUES
    ('comissao_plataforma', '10'),
    ('limite_servicos_prestador', '10'),
    ('prazo_pagamento_dias', '7'),
    ('modo_manutencao', '0');

-- Inserir um administrador padrão (senha: admin123)
-- Para gerar o hash: use bcryptjs com saltRounds=10
-- Senha padrão: admin123
INSERT IGNORE INTO users (nome, email, senha_hash, telefone, tipo, status)
VALUES (
    'Administrador',
    'admin@shalumoplaces.com',
    '$2a$10$X7UrH5C0m0vdWqMgdnXnze3Xb7wCE8JY2u5bMbF/3K.jQLvJD.nmy',
    '+258840000000',
    'admin',
    'ativo'
);
