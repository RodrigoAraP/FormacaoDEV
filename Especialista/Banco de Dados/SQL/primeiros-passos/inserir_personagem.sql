INSERT INTO personagem (id, nome, altura, destaque, nascimento)
VALUES (1, 'Luke Skywalker', 1.75, TRUE, '3091-10-25');
INSERT INTO personagem (id, nome, destaque)
VALUES (2, 'Chewbacca', TRUE);
INSERT INTO personagem (nome, altura, nascimento, id, destaque)
VALUES ('Darth Vader', 2.02, '2947-05-14', 3, TRUE);
INSERT INTO personagem 
VALUES (4, 'Jabba The Hutt', 1.75, FALSE, '2920-12-06');
INSERT INTO personagem
VALUES (5, 'Snooke', 2.13, FALSE, '2097-04-28'),
       (6, 'Leia', 1.5, TRUE, '3093-08-11');

SELECT * FROM personagem;