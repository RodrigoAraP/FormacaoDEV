-- contar quantos emprestimos de livros foram feitos por autor
SELECT a.nome, COUNT(*) as total_emprestimos
FROM autores a
JOIN livros l on a.autorId = l.autorId
join emprestimos e on l.livroId = e.livroId
GROUP BY a.nome

-- Listar todos os altores que tem mais de um livro na biblioteca
SELECT a.nome, COUNT(*) as total_livros
FROM autores a
JOIN livros l on a.autorId = l.autorId
GROUP BY a.nome
HAVING COUNT(*) > 1;

-- Listar todos os membros que tem mais de um emprestimo
SELECT m.nome, COUNT(*) as total_emprestimos
FROM membros m
JOIN emprestimos e on m.membroId = e.membroId
WHERE e.status = 'emprestado'
GROUP BY m.nome
HAVING COUNT(*) > 1;