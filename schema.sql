-- SeguroWeb - schema MySQL
-- Compatível com MySQL 8.x / MariaDB moderno.
-- Execute antes da migração do SQLite.

SET NAMES utf8mb4;
SET time_zone = '+00:00';

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(160) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'admin',
  created_at VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(160) NOT NULL,
  expires_at VARCHAR(40) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_sessions_user_id (user_id),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS registration_pins (
  email VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  pin_salt TEXT NOT NULL,
  expires_at VARCHAR(40) NOT NULL,
  attempts INT NOT NULL DEFAULT 0,
  consumed_at VARCHAR(40),
  created_at VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clients (
  id VARCHAR(200) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  data_json LONGTEXT NOT NULL,
  created_by VARCHAR(160),
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  INDEX idx_clients_created_by (created_by),
  INDEX idx_clients_name (name),
  CONSTRAINT fk_clients_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS analyses (
  id VARCHAR(160) PRIMARY KEY,
  client_id VARCHAR(200),
  file_name VARCHAR(500),
  summary TEXT,
  result_json LONGTEXT NOT NULL,
  created_by VARCHAR(160),
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_analyses_client_id (client_id),
  INDEX idx_analyses_created_by (created_by)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS reports (
  id VARCHAR(160) PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  type VARCHAR(120) NOT NULL,
  content_json LONGTEXT NOT NULL,
  created_by VARCHAR(160),
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_reports_created_by (created_by),
  INDEX idx_reports_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS attachments (
  id VARCHAR(160) PRIMARY KEY,
  client_id VARCHAR(200),
  claim_id VARCHAR(160),
  file_name VARCHAR(500) NOT NULL,
  mime_type VARCHAR(255),
  size BIGINT DEFAULT 0,
  content_base64 LONGTEXT,
  storage_note TEXT,
  created_by VARCHAR(160),
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_attachments_client_id (client_id),
  INDEX idx_attachments_claim_id (claim_id),
  INDEX idx_attachments_created_by (created_by)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS agenda_events (
  id VARCHAR(160) PRIMARY KEY,
  client_id VARCHAR(200),
  client_name VARCHAR(255),
  scheduled_at VARCHAR(40) NOT NULL,
  contact_type VARCHAR(80) NOT NULL,
  product VARCHAR(255),
  duration_minutes INT NOT NULL DEFAULT 30,
  notes TEXT,
  status VARCHAR(40) NOT NULL DEFAULT 'pendente',
  result VARCHAR(40) NOT NULL DEFAULT 'pendente',
  cancellation_reason TEXT,
  no_show_reason TEXT,
  completed_at VARCHAR(40),
  actual_duration_minutes INT,
  result_notes TEXT,
  proposal_value DECIMAL(15,2),
  estimated_commission DECIMAL(15,2),
  follow_up_date VARCHAR(40),
  recurrence VARCHAR(40),
  recurrence_until VARCHAR(40),
  created_by VARCHAR(160) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  deleted_at VARCHAR(40),
  INDEX idx_agenda_created_by (created_by),
  INDEX idx_agenda_client_id (client_id),
  INDEX idx_agenda_scheduled_at (scheduled_at),
  INDEX idx_agenda_status (status),
  CONSTRAINT fk_agenda_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS closed_policies (
  id VARCHAR(160) PRIMARY KEY,
  client_id VARCHAR(200) NOT NULL,
  client_name VARCHAR(255) NOT NULL,
  product VARCHAR(255) NOT NULL,
  insurer VARCHAR(255) NOT NULL,
  policy_number VARCHAR(160),
  valid_until VARCHAR(40),
  premium DECIMAL(15,2) DEFAULT 0,
  coverage DECIMAL(15,2) DEFAULT 0,
  deductible DECIMAL(15,2) DEFAULT 0,
  notes TEXT,
  status VARCHAR(40) NOT NULL DEFAULT 'vigente',
  score INT DEFAULT 0,
  risk VARCHAR(40) DEFAULT 'medio',
  data_json LONGTEXT NOT NULL,
  created_by VARCHAR(160) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  deleted_at VARCHAR(40),
  INDEX idx_policies_created_by (created_by),
  INDEX idx_policies_client_id (client_id),
  INDEX idx_policies_valid_until (valid_until),
  CONSTRAINT fk_policies_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS claims (
  id VARCHAR(160) PRIMARY KEY,
  client_id VARCHAR(200) NOT NULL,
  client_name VARCHAR(255) NOT NULL,
  policy_id VARCHAR(160),
  occurrence_date VARCHAR(40) NOT NULL,
  notice_date VARCHAR(40),
  claim_type VARCHAR(120) NOT NULL,
  insurer VARCHAR(255),
  claim_number VARCHAR(160),
  description TEXT,
  estimated_loss DECIMAL(15,2) DEFAULT 0,
  indemnified_value DECIMAL(15,2) DEFAULT 0,
  status VARCHAR(40) NOT NULL DEFAULT 'aberto',
  next_action TEXT,
  next_action_date VARCHAR(40),
  contact_person VARCHAR(255),
  notes TEXT,
  data_json LONGTEXT NOT NULL,
  created_by VARCHAR(160) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  deleted_at VARCHAR(40),
  INDEX idx_claims_created_by (created_by),
  INDEX idx_claims_client_id (client_id),
  INDEX idx_claims_policy_id (policy_id),
  INDEX idx_claims_status (status),
  CONSTRAINT fk_claims_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS insurers (
  id VARCHAR(160) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  general_conditions_file_name VARCHAR(500),
  general_conditions_mime_type VARCHAR(255),
  general_conditions_size BIGINT DEFAULT 0,
  general_conditions_base64 LONGTEXT,
  price_table_file_name VARCHAR(500),
  price_table_mime_type VARCHAR(255),
  price_table_size BIGINT DEFAULT 0,
  price_table_base64 LONGTEXT,
  condition_documents_json LONGTEXT,
  condition_documents_meta_json LONGTEXT,
  notes TEXT,
  created_by VARCHAR(160),
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  deleted_at VARCHAR(40),
  INDEX idx_insurers_name (name),
  INDEX idx_insurers_deleted_at (deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id VARCHAR(160),
  action VARCHAR(160) NOT NULL,
  entity_type VARCHAR(120),
  entity_id VARCHAR(200),
  metadata_json LONGTEXT,
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_audit_user_id (user_id),
  INDEX idx_audit_created_at (created_at),
  INDEX idx_audit_action (action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS settings (
  `key` VARCHAR(255) PRIMARY KEY,
  value_json LONGTEXT NOT NULL,
  updated_at VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

