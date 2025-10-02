-- INNER JOIN: (Padrão)
-- LEFT JOIN
-- RIGHT JOIN
-- FULL JOIN

SELECT livros.titulo, livros.ano_publicacao, autores.nome, autores.nacionalidade
FROM livros
FULL JOIN autores ON livros.autorId = autores.autorId;

-- Listar todos os livros que a Alice Silva pegou emprestado
SELECT m.nome, l.titulo
FROM membros m
JOIN emprestimos e ON m.membroId = e.membroId
JOIN livros l ON e.livroId = l.livroId
WHERE m.nome = 'Alice Silva';

-- Listar todos os membros que tem livros em atraso
SELECT m.nome, m.email, e.status
FROM membros m
JOIN emprestimos e ON m.membroId = e.membroId
WHERE e.status = 'atrasado'
OR e.status = 'emprestado';

-- Listar todos os livros devolvidos por membros
SELECT m.nome as membro, l.titulo as livro, a.nome as autor
FROM membros m
JOIN emprestimos e ON m.membroId = e.membroId
JOIN livros l ON e.livroId = l.livroId
JOIN autores a ON l.autorId = a.autorId
WHERE e.status = 'devolvido';