-- alterar tipo de dado de uma coluna
ALTER TABLE livro
  ALTER COLUMN autor TYPE VARCHAR(100);

-- remover constraint de uma coluna
ALTER TABLE livro
  ALTER COLUMN ano_publicacao DROP NOT NULL;

-- adicionar constraint de uma coluna
ALTER TABLE livro
  ALTER COLUMN genero SET NOT NULL;

-- adicionar uma nova coluna
ALTER TABLE livro
  ADD COLUMN isbn CHAR(20) UNIQUE;

-- renomear uma coluna
ALTER TABLE livro
  RENAME isbn TO isbn_alterado;

-- deletar uma coluna
ALTER TABLE livro
  DROP COLUMN isbn_alterado;