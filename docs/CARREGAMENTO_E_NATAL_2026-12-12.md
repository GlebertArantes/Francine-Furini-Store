# Carregamento e Natal — 12/12/2026

## Evidências e limite do diagnóstico

GL relatou tela branca ou carregamento contínuo. O commit b059e76 tinha CI e deploys Pages aprovados. A sessão recebeu bloqueio de rede do ambiente ao abrir o domínio e o Pinterest; isso não comprova indisponibilidade da loja para clientes. Não foi possível obter o erro do navegador do GL ou confirmar a causa exata em produção.

A leitura do código confirmou duas lacunas reproduzíveis: consultas REST sem prazo limite (inclusive leitura do JSON) e app vazio no HTML quando o módulo principal falha. A decoração e o cenário funcionaram em prévia local com catálogo simulado.

## Correções

- Requisições públicas de leitura encerram em 15 segundos, cancelam o sinal e permitem nova tentativa. Inclui resposta cujo corpo nunca termina. Não altera envios de pedidos.
- HTML apresenta estado de carregamento antes do JavaScript. Um script independente, sem imports, mostra aviso e botão de recarga quando há falha ou demora na inicialização.
- O estado inicial é removido pela montagem normal. Erros posteriores não substituem a loja nem interferem em formulários.
- Nenhum dado, configuração Cloudflare, DNS, credencial, pedido ou estoque foi alterado.

Isso corrige os casos reproduzidos, mas não é comprovação de resolução do incidente específico relatado pelo GL. Se persistir, coletar Console/Network do navegador afetado e comparar domínio oficial com o endereço Pages.

## Referências natalinas

Pesquisa editorial acessível do Pinterest: https://create.pinterest.com/pt-br/blog/white-house-holiday-decorating-ideas/

Direção aplicada: folhagem em camadas, laços vermelhos, ornamentos dourados e luz quente. Arte original criada para a Francine; não houve download, cópia ou hotlink de Pins. A busca de Pins no navegador foi bloqueada pelo ambiente, então nenhum Pin individual foi inspecionado. Cenário e laço realistas permanecem; a campanha encerra em 26/12/2026 00h de Brasília.

## Validação

Testes automatizados de ausência de resposta, corpo travado, nova tentativa, HTTP 503, falha de script e proteção da loja já montada. Navegador local usa fixtures, não banco de produção. CI completo deve passar antes da integração.
