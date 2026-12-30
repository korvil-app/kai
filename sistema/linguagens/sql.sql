-- K-A.I em SQL — memória e registros do foco: ideias e arquitetura de projetos
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-A.I',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-A.I');
SELECT * FROM registros WHERE ia = 'K-A.I';
