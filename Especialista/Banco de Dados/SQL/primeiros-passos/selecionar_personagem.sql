SELECT * FROM personagem;
SELECT id, nome FROM personagem;
SELECT nome, id FROM personagem;
SELECT id as identificado, nome as nome_completo FROM personagem;

SELECT * FROM personagem WHERE id = 1;
SELECT * FROM personagem WHERE id <> 1;
SELECT nome, id FROM personagem WHERE id <> 1;
SELECT altura 
FROM personagem 
WHERE nome = 'Leia';
SELECT nome, altura * 3 AS altura_triplicada
FROM personagem 
WHERE id <> 3;
SELECT nome, altura
FROM personagem 
WHERE id <= 3;