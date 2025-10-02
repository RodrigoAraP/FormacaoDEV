SELECT * FROM livros;

SELECT 
MIN(ano_publicacao) as ano_minimo,
MAX(ano_publicacao) as ano_maximo,
SUM(numero_paginas) as soma_paginas,
AVG(numero_paginas) as media_paginas,
COUNT(*) as quantidade_livros
FROM livros;

SELECT autorId, genero,
MIN(ano_publicacao) as ano_minimo,
MAX(ano_publicacao) as ano_maximo,
SUM(numero_paginas) as soma_paginas,
AVG(numero_paginas) as media_paginas,
COUNT(*) as quantidade_livros
FROM livros
GROUP BY autorId, genero;