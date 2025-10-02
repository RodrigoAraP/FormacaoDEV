SELECT * FROM livros
ORDER BY numero_paginas;

SELECT * FROM livros
ORDER BY ano_publicacao DESC;

SELECT * FROM livros
ORDER BY ano_publicacao, numero_paginas DESC;

-- ordenar os membros pela quantidade de livros emprestados e por paginas lidas
SELECT m.nome, COUNT(*) as total_emprestimos, SUM(l.numero_paginas) as total_paginas_lidas
FROM membros m
JOIN emprestimos e on m.membroId = e.membroId
JOIN livros l on e.livroId = l.livroId
GROUP BY m.nome
ORDER BY total_emprestimos DESC, total_paginas_lidas DESC;