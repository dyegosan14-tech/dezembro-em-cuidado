# Saúde 365 — V7.0.0

## Escopo
Consolidação do portal Dezembro em Cuidado com agenda anual de 12 meses, rede Outubro Rosa e Novembro Azul, biblioteca, trilhas educativas, quiz, divulgação com QR Code, PWA, acessibilidade e Central de Privacidade. Mantidos o crédito do desenvolvedor e o endereço original do QR Code.

## Publicação
A sincronização com a branch hostinger utiliza os artefatos do workflow de qualidade aprovado da mesma revisão. O manifesto, a homologação e os hashes são conferidos antes de publicar. A branch hostinger contém somente arquivos públicos. O painel LGPD/editorial continua local.

## Operação
Node 22.13 ou superior. `npm ci`, `npm test`, `npm run build`, `npm run dev`. Painel local: consulte governance/README.md. Para exportar pacote: `npm run prepare:hostinger` em diretório de saída novo. A recuperação de versão usa o workflow de rollback existente, com confirmação explícita e SHA validado.

## Evidência anterior
V6.9: 41 testes aprovados, zero vulnerabilidades npm, três notas de desempenho 98/100/100 na página principal; as outras categorias 100. A V7.0 requer nova validação; não se transfere a pontuação anterior para a nova versão.

## Pendências antes de aceite institucional
Domínio Hostinger real, links externos, revisão humana de acessibilidade e conteúdo, controlador e canal de privacidade, retenção e regras da hospedagem. Não é certificação LGPD ou garantia de desempenho. Consulte HOMOLOGACAO.md e LGPD-PENDENCIAS.md.
