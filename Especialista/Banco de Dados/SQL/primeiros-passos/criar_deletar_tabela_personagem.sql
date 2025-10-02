SHOW TABLES;
CREATE TABLE IF NOT EXISTS personagem (
  id INT,
  nome VARCHAR(120),
  altura DECIMAL(4,2),
  destaque BOOLEAN,
  nascimento DATE
);
DROP TABLE IF EXISTS starwars.personagem;