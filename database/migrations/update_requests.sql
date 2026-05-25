-- ================================================================
-- MIGRATION: Actualizar tabela requests para suportar pedidos gerais
-- ================================================================

-- Tornar service_id nullable (pedidos gerais sem serviço específico)
ALTER TABLE requests MODIFY COLUMN service_id INT NULL;

-- Adicionar campos para pedidos gerais de clientes
ALTER TABLE requests 
  ADD COLUMN titulo_servico VARCHAR(150) NULL AFTER service_id,
  ADD COLUMN categoria_servico VARCHAR(100) NULL AFTER titulo_servico,
  ADD COLUMN duracao VARCHAR(50) NULL AFTER categoria_servico;

-- Criar directório de uploads de portfólio (estrutura lógica)
-- Os ficheiros vão para: public/uploads/portfolio/

-- Adicionar coluna lida ao chat_messages (se não existir)
ALTER TABLE chat_messages 
  MODIFY COLUMN lida TINYINT(1) DEFAULT 0;
