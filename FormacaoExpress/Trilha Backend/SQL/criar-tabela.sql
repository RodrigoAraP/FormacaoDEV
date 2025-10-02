CREATE TABLE livro (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(255) NOT NULL,
  ano_publicacao SMALLINT NOT NULL,
  genero VARCHAR(50) DEFAULT 'Desconhecido'
);

DROP TABLE livro;

CREATE TABLE IF NOT EXISTS livro (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(255) NOT NULL,
  ano_publicacao SMALLINT NOT NULL,
  genero VARCHAR(50) DEFAULT 'Desconhecido'
);

DROP TABLE IF EXISTS livro;
