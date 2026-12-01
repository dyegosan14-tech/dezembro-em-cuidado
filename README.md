# Dezembro em cuidado

Portal institucional independente de conscientização sobre HIV/Aids e outras ISTs e prevenção ao câncer de pele. Edição 2026. Front-end sem backend, sem cadastro e sem coleta de dados pessoais. Preferência de campanha armazenada apenas no navegador (`localStorage`).

## Como executar (Visual Studio Code)

Pré-requisito: Node.js 20 ou 22 LTS e npm. No terminal, dentro desta pasta:

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite (normalmente http://localhost:5173). Para compilar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

Publique a pasta `dist/` em um servidor estático. Para publicação em subpasta, configure `base` no Vite (e revise o caminho do favicon). A versão HTML avulsa entregue separadamente permite abrir o portal sem instalar npm.

## Estrutura

```text
portal-dezembro/
├── index.html                 # HTML semântico, metadados e seções
├── package.json               # Scripts Vite
├── public/
│   └── marca.svg              # Identidade visual original
├── src/
│   ├── main.js                # Filtros, quiz, renderização e navegação
│   ├── style.css              # Tokens, responsividade e estados visuais
│   └── data/
│       └── campaignData.js    # Dados, fontes, guias, perguntas e CTA
└── README.md
```

## Manutenção

- `modes`: conteúdo e indicadores dos três temas. O seletor filtra panorama, guias, quiz e links de ajuda.
- `stats`: números com ano-base, fonte e natureza do dado. HIV/Aids: boletim nacional de 2025, referência 2024; câncer: INCA, estimativa anual 2026–2028. Não confundir registros com projeções; nenhum número é consultado ao vivo.
- `guides`, `abcde`, `questions`, `help`, `sources`: conteúdo centralizado. Após editar, revisar as fontes e submeter o conteúdo a aprovação clínica antes de publicar institucionalmente. Não há taxa de cura numérica sem fonte/contexto clínico específico.
- Quiz: 8 perguntas no modo Ambos; 4 em cada modo individual. Feedback, fonte, pontuação e reinício das perguntas visíveis. Alternar o foco preserva respostas enquanto a página estiver aberta.
- CSS: cores de texto/CTA ligeiramente mais escuras que as cores de destaque, para contraste. Navegação por teclado, foco visível, atributos ARIA e preferência de movimento reduzido. Recomenda-se auditoria WCAG formal antes de produção.
- Google Fonts e Lucide oficial (CDN fixada em 0.468.0) são recursos opcionais externos; fontes de sistema e SVG locais mantêm o funcionamento sem rede. Links oficiais exigem internet.
- Identidade neutra “Dezembro em cuidado”; substitua por marca institucional autorizada quando necessário. Portal sem afiliação oficial com os órgãos citados.

## Validação

O ambiente de criação não conseguiu acessar o registro npm; por isso, a instalação e o build Vite não foram executados aqui. O código JavaScript foi validado sintaticamente. Em Chromium, com o HTML estático carregado diretamente no DOM e recursos externos bloqueados, foram testados os três temas, quiz, reinício, guia ABCDE, menu mobile e ausência de rolagem horizontal em 375 px. Não foram realizados auditoria WCAG formal nem testes com todos os navegadores. Para distribuição, execute `npm install` e `npm run build` em ambiente com acesso ao registro npm.


## Atualização visual 1.1
- Fotografia ilustrativa gerada por IA, armazenada localmente em `public/images/campanha.webp` (sem dependência de serviço externo).
- Faixa vetorial animada, transições de tema, animações de entrada na rolagem e feedback do quiz.
- Botão de voltar ao topo, navegação por teclado e suporte a `prefers-reduced-motion`.
- As animações são curtas e não exigem bibliotecas extras. O conteúdo e os dados clínicos da versão anterior foram preservados.

## Publicação no GitHub Pages

A versão estática autônoma está em `docs/index.html`, com CSS, JavaScript e imagem incorporados. Para publicar, acesse Settings → Pages → Build and deployment, selecione Deploy from a branch, branch `main` e pasta `/docs`, e salve. Endereço previsto: https://dyegosan14-tech.github.io/dezembro-em-cuidado/

O projeto Vite permanece na raiz. Ao editar o código-fonte, atualize também a versão estática em docs antes de publicar. A versão estática foi recuperada do HTML entregue no projeto; o build Vite ainda precisa ser validado com npm.

## Versão 3.0

Banners por tema (foto original e duas ilustrações SVG originais), controles manuais do carrossel, contadores, FAQ, biblioteca de materiais oficiais, atalhos de atendimento, compartilhamento, quiz com revisão, ABCDE expansível, modo escuro e preferências de leitura locais. Ícones SVG locais. Dados permanecem com os períodos originalmente documentados; revisão clínica continua recomendada.

`npm test` executa testes de integridade; `npm run test:e2e` exige Playwright Chromium; `npm run audit` executa Lighthouse após o build. Metas de 95 são metas, não resultados medidos. `npm run sync:pages` copia a fonte para docs sem bundler e `npm run check:pages` confere a sincronização. O workflow quality verifica dados, build, E2E e Lighthouse em push/PR. Para deploy via Actions, altere Settings → Pages → Source para GitHub Actions e execute Publicar GitHub Pages. Se usa Deploy from a branch, mantenha main /docs; o HTML já está sincronizado neste commit. Não foi possível gerar package-lock.json localmente devido à indisponibilidade do npm; gere e versione após instalação, depois troque npm install por npm ci no CI.

## Animação das faixas

As ondas vermelha e laranja têm movimento contínuo e periódico, com durações de 18 e 24 segundos e sentidos opostos. O controle Pausar ondas nas preferências de leitura permite interromper a animação e preserva a escolha localmente. A preferência de movimento reduzido do sistema desativa a animação automaticamente. Testes E2E cobrem movimento, pausa, persistência e acessibilidade.

## Versão 3.1 — navegação e qualidade

Atalhos editoriais para guias, quiz, materiais e atendimento; progresso de leitura e destaque da seção atual; busca local de dúvidas com filtro por campanha; compartilhamento específico via parâmetro `?campanha=ambos|vermelho|laranja` (sem coleta de dados). Ajustes de contraste e header em telas intermediárias. O GitHub Actions passa a utilizar Ubuntu 24.04 no job de qualidade: a execução 46636938151 compilou o Vite e passou nos três testes unitários, mas falhou ao instalar Chromium com Playwright 1.56.1 no Ubuntu 26.04. Os novos testes e a auditoria ainda dependem de nova execução. O workflow de deploy permanece manual.

## Versão 4.0 — divulgação e aplicativo

Infográficos sem misturar indicadores de unidades ou períodos diferentes; artes SVG originais quadradas com QR Code real do endereço previsto do portal; microparallax do banner em ponteiro fino com respeito a movimento reduzido; manifesto, ícones e service worker para uso offline após a primeira visita online em HTTPS. A instalação depende do navegador. Links oficiais externos não funcionam offline. O cache é separado por escopo e versão; aumente a versão em package.json a cada alteração publicada e rode npm run sync:pages. O build gera o manifesto de arquivos de cache para dist; npm run test:pwa valida offline em Chromium após npm run build. QR Code e compartilhamento apontam ao endereço previsto do GitHub Pages, que depende de ativação. Os materiais são educativos independentes e devem passar por revisão clínica antes de distribuição institucional.

## Versão 4.1 — Central de Privacidade (etapa inicial)

A página `/privacy/index.html` documenta os tratamentos identificados no código, armazenamento local e direitos LGPD; inclui controles de exclusão, aviso de ciência não confundido com consentimento e modelo de solicitação sem coleta de dados. Removido o carregamento automático de fontes externas. Não existe canal DPO configurado, formulário de envio, registro de protocolos ou certificação de conformidade. Consulte `LGPD-PENDENCIAS.md` antes da publicação institucional. A Hostinger recebe a mesma central e mantém seu domínio e QR existentes. O teste do QR agora rola até a imagem lazy-loaded antes de verificar dimensões.

## Versão 4.2 — Governança LGPD local

Créditos de desenvolvimento no rodapé da campanha e da Central de Privacidade: Dyego Santos, pessoa física. O crédito não identifica automaticamente o controlador. Painel administrativo separado do site público em `governance/`, com SQLite local, autenticação, sessão, checklist, inventário, riscos, registros internos não identificáveis de incidentes/solicitações, auditoria e exportação JSON. Requer Node.js 22.13+; consulte `governance/README.md`. Não enviar a pasta administrativa nem o banco para a Hostinger. O canal real do titular continua pendente de configuração.

## Versão 5.0 — conhecimento e Saúde 365

Mantém identidade, fotografias/ilustrações existentes e animações. Adiciona menu inferior mobile, trilhas, biblioteca pesquisável, desafio em dois níveis, calendário anual com fonte oficial, serviços do SUS, galeria ampliável, PNG local e impressão/salvar PDF pelo navegador. Não registra respostas nem localização. Histórico da política e headers defensivos para Hostinger. A auditoria axe verifica violações críticas, e jsQR testa o endereço do QR. O workflow de links sinaliza falhas para revisão, sem presumir que bloqueios HTTP sejam links quebrados.

### Publicação

A validação gera artefato `portal-homologacao`. Após sucesso do workflow de qualidade em push de main, o workflow `Sincronizar hospedagem Hostinger` prepara os arquivos estáticos e atualiza a branch hostinger sem enviar o painel administrativo. O deploy externo requer Git/auto-deploy configurado na Hostinger. Caso necessário, execute manualmente o workflow após validação do mesmo SHA. Histórico da branch permite rollback: use o painel Git da hospedagem ou reverta o commit de origem, valide e publique novamente; não force push. A configuração de URLs está em src/data/siteConfig.js. A geração do lockfile possui workflow manual, que disponibiliza um artefato para revisão e commit; não há lockfile fabricado. Para publicação definitiva ainda são necessárias auditoria da hospedagem, identificação do responsável/canal e revisão jurídica. Não foi criada uma série histórica de indicadores sem fontes comparáveis.

### Versão 5.0.1 — recuperação e histórico

Comparação relativa 2023/2024 de óbitos por Aids, base 2023 = 100 e 2024 ≈ 87, derivada exclusivamente da redução publicada de 13%; não se trata de contagens observadas. O workflow de qualidade disponibiliza o lockfile resolvido como artefato. Revise e versione esse arquivo antes de adotar npm ci. Workflow manual `Recuperar versão Hostinger` exige SHA completo de uma revisão anterior da branch e confirmação RECUPERAR; cria um novo commit, preservando o histórico. Verifique o conteúdo e riscos da versão anterior antes de executar. O próximo push validado em main pode republicar a versão mais recente.

## Versão 5.1 — calendário detalhado e publicação verificável

Filtro por mês, atalho ao mês atual e datas selecionadas do Calendário da Saúde do Ministério da Saúde (consulta 01/12/2026). Ajustados temas de fevereiro, abril e maio para corresponder à referência. Incluída orientação proporcional sobre pequeno porte na Central de Privacidade; identidade do controlador e canal continuam pendentes. O workflow ignora revisões antigas em vez de falhar por divergência de SHA. A qualidade gera lockfile somente quando ausente, valida com npm ci, publica o arquivo real em main e solicita nova validação. Instalações subsequentes usam npm ci. O pacote Hostinger inclui release.json (versão e SHA públicos) e o workflow Verificar portal em produção testa diariamente conteúdo, versão e cabeçalhos sem coletar dados de visitantes. O teste não substitui auditoria de logs, fornecedores e transferências da hospedagem. A publicação depende do auto-deploy habilitado na Hostinger. Para diagnóstico manual: npm run check:hostinger.

## Versão 5.2 — busca global e publicação verificável

Busca local com Ctrl/Cmd+K, filtros por campanha, navegação por teclado e indicação de seção ativa no celular; termos não persistem no navegador nem são enviados. Aviso de atualização PWA evita recarregamento automático durante leitura e quiz. Fallback offline em erro de servidor 5xx. Lockfile já versionado, mantendo as versões de dependências e atualizando apenas a versão do projeto. Pacote Hostinger validado por lista permitida de diretórios/arquivos públicos; release.json contém SHA da origem e hashes SHA-256 dos arquivos. Workflow confirma a revisão enviada à branch e monitoramento compara arquivos recebidos com o manifesto. A integridade ajuda a detectar inconsistências, não equivale a assinatura criptográfica ou auditoria de infraestrutura. Testes do ambiente de produção continuam dependendo da configuração da Hostinger. A Central de Privacidade informa a busca local e mantém pendente a definição do canal real.

## Versão 5.3 — correção de busca e painel de governança

Corrigido Escape na busca (inclusive quando o input search está preenchido) e conflito com menu mobile. Atalhos educativos no banner, refinamento de cards e painel local com progresso, matriz de prioridade, alerta de prazos definidos manualmente, filtros por status/texto e impressão. Servidor Vite e preview padrão restritos ao loopback; não expor servidores de desenvolvimento à rede. A auditoria 5.2 registrou 17 vulnerabilidades (14 altas) em dependências de desenvolvimento; o workflow manual Atualizar dependências em homologação prepara Vite 6.4.6 e LHCI 0.16.1 indicados no relatório, executa os testes e abre revisão separada; a correção só se confirma após nova auditoria e merge. Nenhuma dependência foi alterada silenciosamente neste commit, e o site estático não inclui node_modules. As fotografias existentes foram preservadas. A definição de controlador/canal de privacidade continua pendente.

## Versão 5.4 — integridade e manutenção de segurança

A auditoria da 5.3 identificou 17 vulnerabilidades de desenvolvimento (14 altas). O workflow de manutenção é iniciado ao alterar sua configuração em main, resolve as versões Vite 6.4.6 e LHCI 0.16.1, gera lockfile pelo npm, registra a auditoria, bloqueia vulnerabilidades altas/críticas e executa os testes unitários, build, E2E, PWA e Lighthouse. Só então incorpora package.json e package-lock.json na revisão ainda atual de main e solicita nova validação. Não considerar a correção concluída antes do resultado da auditoria; vulnerabilidades restantes baixas/moderadas devem ser revisadas. O portal estático não inclui node_modules. A verificação de produção compara todos os assets públicos do manifesto, sem tentar baixar arquivos ocultos. Cabeçalhos de cache ajustados para release.json e bloqueio de arquivos ocultos quando suportado. Painel local: validação de datas reais e UUID, transações de escrita e auditoria, secure_delete do SQLite (não substitui descarte seguro de backups ou criptografia). Nenhum dado de saúde é solicitado. Canal do controlador ainda pendente.

## V5.5 — Rede Saúde 365

Outubro Rosa e Novembro Azul no calendário, busca e rodapé; cartões vetoriais locais, exportação ICS anual com 12 eventos mensais sem alarmes e sem coleta de dados, galeria renderizada uma única vez. Links externos abrem por iniciativa do visitante. Preservadas as fotografias atuais. Dependências Vite 6.4.6 e LHCI 0.16.1 incorporadas após homologação anterior.

## Versão 6.0 — Saúde 365

Consolidação das etapas 5.5–6.0: integração de Outubro Rosa e Novembro Azul, agenda ICS anual, otimização da renderização de galeria, metadados SEO e compartilhamento social, relatório local de armazenamento sem valores das preferências, matriz de riscos e indicadores CSV agregados. Os portais externos abrem por iniciativa do visitante. O painel permanece local e não faz parte da publicação pública. O aviso de privacidade 0.4 ainda é minuta; controlador/canal de privacidade e auditoria da hospedagem pendentes. Fotografias existentes preservadas; cartões novos usam laços vetoriais. Não é certificação de conformidade nem revisão jurídica definitiva. O calendário anual é uma agenda educativa, não recomendação individual de saúde.

## V6.1 — agenda personalizável e indexação

A agenda ICS permite exportar todos os meses ou somente um mês, mantendo URLs e datas de início/fim de cada evento. Impressão/salvamento PDF pelo navegador apresenta apenas a agenda selecionada e restaura os filtros depois. Os portais de outubro e novembro continuam com os endereços originais. O pacote Hostinger gera sitemap.xml e robots.txt para o domínio principal; ambos integram o manifesto de integridade. O sitemap lista apenas páginas públicas próprias, não portais externos. Não é garantia de indexação ou publicação em produção. Não foram acrescentados rastreadores ou dados pessoais.

## V6.2 — qualidade da publicação e agenda mobile

Atalho para os três meses com portais próprios, controles responsivos e cabeçalho de impressão com ano/mês, incluindo os endereços externos no papel. Novos testes constroem um pacote temporário com o script de hospedagem, comparam hashes de todos os arquivos, verificam canonical, sitemap e robots, e executam a agenda em largura de 390px sob a política CSP extraída do .htaccess. A simulação HTTP local verifica apenas os arquivos permitidos e não comprova a configuração real do Apache/Hostinger. Os testes não acessam os portais externos; a auditoria semanal de links permanece responsável por sinalizar falhas de rede. Não foram adicionados rastreadores. Canal real de privacidade e verificação de produção pendentes.

## V6.3 — Biblioteca Saúde 365

Organiza os materiais, perguntas e referências já utilizadas pelo conteúdo, mais os portais Outubro Rosa e Novembro Azul, com filtros por categoria, instituição e busca sem acentos. Exporta referências distintas em TXT, sem incluir termos de busca; o arquivo pode revelar interesses pela seleção. Nenhum conteúdo médico novo foi introduzido. Filtros não persistem nem são enviados. Aviso de privacidade 0.5 registra a mudança. Testes unitários e de navegação adicionados. A identidade do controlador/canal continua pendente.

## V6.4 — Gestão editorial local

Módulo interno de controle de fontes e revisão por campanha, com datas, status, indicadores, lista de revisões próximas/vencidas (hoje ou anteriores) e exportação JSON. Validação de referência HTTPS pública e datas; conclusão não equivale a publicação. Mantém banco existente, autenticação e auditoria do painel local. Nenhum acesso administrativo adicionado ao site público. Consulte governance/README.md. Não foram inseridos novos dados médicos nem referências não verificadas.

## V6.5 — Evidências de qualidade e sincronização

O GitHub Actions coleta TAP dos testes unitários, JSON do Playwright (navegação e PWA), JSON do npm audit e relatórios Lighthouse. O resumo Markdown aparece no workflow e o artefato `relatorio-qualidade` inclui JSON/Markdown e evidências brutas. Dados ausentes aparecem como não medidos, não zero. As notas Lighthouse abaixo de 95/100 são avisos, não bloqueios de publicação. O relatório usa medições reais da execução em homologação, sem dados dos visitantes. Para gerar resumo local de evidências existentes: `npm run report:quality`. A sincronização usa rsync com checksum e verifica o SHA da origem e release.json mesmo quando nenhum arquivo parece alterado. A V6.4 passou nos testes, mas a branch hostinger permaneceu na 6.3 apesar do workflow verde; a correção precisa ser validada em nova execução. A disponibilidade no domínio Hostinger e o canal de privacidade continuam pendentes.

## V6.6 — Segurança e privacidade

A validação de dependências passa a bloquear publicação se a auditoria falhar, estiver ausente ou detectar vulnerabilidades altas/críticas; evidências permanecem disponíveis. Painel administrativo de usuário único: login novo invalida sessões anteriores, mutações revalidam sessão após leitura do corpo, requisições de contexto cross-site são rejeitadas e a interface oculta registros quando expira a sessão de 30 minutos. A exportação administrativa não inclui token nem horário de expiração da sessão. A limpeza conjunta da Central de Privacidade remove apenas preferências conhecidas, aviso e caches do escopo local, após confirmação; não remove arquivos baixados ou logs do servidor. Aviso atualizado para 0.6. Testes de sessão e limpeza adicionados. O painel continua restrito ao loopback; não é certificação LGPD nem garantia de ausência de falhas. Canal real de privacidade e auditoria da hospedagem continuam pendentes.

## V6.7 — Desempenho

O banner padrão tem título, descrição e imagem no HTML inicial, com fetchpriority alto e reaproveitamento do DOM na inicialização. Temas alternativos ainda são aplicados pelo JavaScript; nesses casos o navegador pode antecipar a imagem padrão. Animação de números só na troca voluntária de tema, com um quadro compartilhado; sem reflow forçado na entrada, observador de revelações sem leitura síncrona de cada card, ondas pausadas fora da área visível e instalação do cache após o evento load. As preferências de movimento reduzido permanecem. Relatório Lighthouse inclui LCP, TBT e CLS de laboratório; meta 95/100, resultado ainda depende de validação. Testes verificam banner sem JS e pausa/retomada das ondas. Não houve troca de fotografias nem remoção de conteúdo.

## V6.8 — Acessibilidade

Atalho de acessibilidade no cabeçalho (visível ao receber foco em telas menores), foco explícito dos destinos internos e do conteúdo principal, retorno de foco da busca ao elemento de origem, informação textual de preferências e aprimoramento de contraste/foco em campos e modo escuro. Aviso de privacidade evita cobrir a navegação inferior no celular e retorna ao conteúdo após confirmação. Testes de teclado e axe da busca em modo escuro. Não constitui certificação de acessibilidade; ainda requer avaliação humana com leitores de tela, diferentes dispositivos e ampliação. V6.7 obteve 100 nas quatro categorias Lighthouse em uma execução de homologação, sem garantia de repetição ou produção.

## V6.9 — Homologação geral

Novo controle de liberação: valida relatório, versão e revisão, testes sem falhas/ignorados/instáveis, auditoria sem gravidade alta/crítica, medições Lighthouse e integridade de todo o pacote. Gera `homologacao.json` dentro do artefato de qualidade; falha bloqueia a sincronização. Lighthouse coleta três medições por página, com mediana das notas disponíveis sinalizada abaixo de 95 como alerta. A aprovação técnica não implica aceite humano ou publicação no domínio externo. Consulte HOMOLOGACAO.md para o checklist de lançamento da V7.0. V6.8: 38 testes aprovados, zero vulnerabilidades, desempenho 89 e demais categorias 100; medições podem variar.

## V7.0 — Consolidação Saúde 365

Entrada unificada de agenda, biblioteca, divulgação e privacidade; identificação da versão no portal e aplicativo (mesmo id e escopo). A sincronização Hostinger baixa o pacote estático e relatório de qualidade da execução aprovada, confere evidência, revisão e hashes, e publica somente o pacote homologado. Consulte RELEASE-7.0.md e HOMOLOGACAO.md. A publicação no domínio externo e a validação institucional continuam independentes. Não foram acrescentados rastreadores, formulários, conteúdo clínico ou novas fotografias.

## V7.0.1 — Marca no cabeçalho

Substitui apenas o ícone de coração do cabeçalho pelo logo da Narciso Enxovais fornecido pelo desenvolvedor, em WebP local (126 × 144 pixels). Preserva o nome Dezembro em Cuidado, rodapé, créditos e demais campanhas. Cache offline atualizado; teste de imagem e largura de cabeçalho em desktop e mobile. A inclusão visual não estabelece por si só identidade do controlador LGPD ou vínculo formal.

## V7.0.2 — Identificação institucional e logo animado

Identificação no início da campanha: CAMPANHA DE CONSCIENTIZAÇÃO/ NARCISO ENXOVAIS 2026. Logo original com flutuação vertical discreta de 3px a cada 4 segundos, sem brilho ou pulsação. Controle de pausa existente abrange ondas e logo; movimento reduzido do sistema desativa a animação. Nenhuma nova chave de armazenamento. Cache e testes atualizados.

## V7.0.3 — PNG e marca-d'água

Logo da Narciso convertido do arquivo original fornecido para PNG transparente otimizado, usado no cabeçalho sem fundo branco no modo claro e como marca-d'água fixa central com opacidade de 5%. No modo escuro, preserva-se fundo claro no logo pequeno para legibilidade; alto contraste e impressão ocultam a marca-d'água. Flutuação anterior preservada, sem alterações nas posições sticky/fixas. Cache atualizado e teste de transparência visual e controles acrescentado.
