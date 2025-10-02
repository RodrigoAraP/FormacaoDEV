-- NOT: negação
SELECT nome, nacionalidade FROM autores WHERE NOT nacionalidade = 'Britânica';

-- AND: e
SELECT * FROM autores WHERE data_nascimento > '1900-01-01' AND nacionalidade = 'Britânica';

-- OR: ou
SELECT * FROM autores WHERE data_nascimento > '1940-01-01' OR nacionalidade = 'Britânica';

SELECT * FROM autores 
WHERE NOT (data_nascimento > '1940-01-01' 
OR nacionalidade = 'Britânica');

SELECT * FROM autores 
WHERE data_nascimento > '1900-01-01' 
AND data_nascimento < '1940-01-01';

-- BETWEEN ... AND ...
SELECT * FROM autores 
WHERE data_nascimento BETWEEN '1900-01-01' AND '1940-01-01';

-- Eliminar duplicatas
SELECT DISTINCT genero, autorId FROM livros;