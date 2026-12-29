# Servir ao Altar

App dos **Acólitos e Coroinhas São Tarcísio**, da Paróquia Nossa Senhora da Conceição de Sabará (MG).

Abra em **https://schneidr17.github.io/servir-altar/** e instale no celular (menu do navegador → *Instalar app* / no iPhone: *Compartilhar → Adicionar à Tela de Início*).

## Duas versões
- **Final:** https://schneidr17.github.io/servir-altar/ (arquivos na raiz).
- **Teste:** https://schneidr17.github.io/servir-altar/teste/ (pasta `teste/`), sem login e só com nomes inventados.

Toda mudança entra primeiro em `teste/`. Depois de aprovada, `python ferramentas/mandar_para_final.py` copia para a versão final. A cada mudança, aumente o número do `CACHE` em `teste/sw.js`.

## O que tem
- Escala das missas em lista ou calendário, com a cor litúrgica de cada celebração
- Sugestão de quem chamar para cada vaga, pela disponibilidade de cada servidor
- Contagem para a próxima escala, lembretes e botão para pôr na agenda do celular
- Palavra do dia, horários fixos da Matriz e aniversariantes
- Contribuições com Pix copia e cola e QR Code

## Onde ficam os dados
- **Exemplo:** ao abrir pela primeira vez, o app mostra nomes fictícios, guardados só no aparelho.
- **Coordenação:** os dados ficam no repositório **privado** `servir-altar-dados`. Cada aparelho da coordenação conecta com uma chave do GitHub (*Contents: Read and write* em `servir-altar` e `servir-altar-dados`).
- **Servidores:** leem `dados/grupo.json`, que é **criptografado** (PBKDF2 + AES-256-GCM) com o código do grupo. Sem o código, o arquivo não pode ser lido. Cadastros, telefones e detalhes de pagamento nunca vão para esse arquivo.
