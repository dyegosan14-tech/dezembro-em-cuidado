# Painel administrativo local de governança LGPD (4.2)

Requer Node.js 22.13+ (node:sqlite). Executado apenas em 127.0.0.1. Não publicar esta pasta na hospedagem estática. Não armazenar dados de pessoas, dados de saúde, documentos, segredos ou evidências identificáveis. O banco SQLite fica por padrão no diretório privado do usuário `~/.dezembro-lgpd/governance.sqlite`; configure LGPD_DATA_DIR para outro diretório privado, fora do Git. O armazenamento não é criptografado pelo aplicativo; mantenha proteção e criptografia do dispositivo, backups seguros e permissões adequadas.

## Executar no PowerShell

```powershell
$secure = Read-Host "Senha administrativa (mínimo 16 caracteres)" -AsSecureString
$env:LGPD_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $secure).Password
npm run lgpd:admin
Remove-Item Env:LGPD_ADMIN_PASSWORD
```

Abra http://127.0.0.1:4182. A senha não é persistida no SQLite; configure a cada inicialização e não compartilhe. O servidor usa sessão de 30 minutos em cookie HttpOnly e SameSite=Strict, limitação de tentativas, validação de origem/CSRF, SQL parametrizado e registro de ações. HTTP somente loopback, sem cookie Secure por se tratar de ambiente local. Não expor o serviço por túnel, proxy ou rede.

Checklist, inventário, riscos, incidentes e solicitações internas são registros administrativos sem identificação dos titulares. O checklist não demonstra conformidade por si só; marque somente após verificar evidências. Os registros de incidentes e solicitações não enviam comunicações, não calculam prazo legal e não substituem um procedimento formal. O painel não tem RBAC multiusuário, criptografia própria, autenticação multifator ou trilha imutável; são necessários para avaliação antes de qualquer implantação pública ou uso de dados reais. Desenvolvedor identificado no rodapé não é automaticamente controlador ou encarregado. Definir funções reais, canal e política com revisão jurídica.

Execute `npm test` com Node 22.13+ para testes de integridade, autenticação, CSRF e registros. Para segurança de pequeno porte, consulte https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte e a Lei nº 13.709/2018.

## V5.3

Indicadores de riscos com matriz interna (probabilidade × impacto, prioridade alta quando produto ≥ 6), pedidos com prazo manual vencido, incidentes em aberto, progresso do checklist, filtros e impressão local. O painel não calcula prazo da LGPD nem define gravidade jurídica. A impressão inclui registros internos exibidos; mantenha o arquivo protegido. Nenhum registro de titular identificado deve ser inserido.

## V5.4

Validação de datas de calendário e ordem de prazo manual; identificadores UUID v4; transações atômicas de criação, edição, checklist e exclusão com auditoria; secure_delete e timeout de bloqueio SQLite. A exclusão não garante eliminação de cópias em backups ou SSD. O painel permanece local e não recebe dados identificáveis de titulares.

## V6.0

Matriz 3×3 de riscos em aberto e exportação CSV de contagens por módulo, sem descrições, títulos ou nomes de pessoas. A matriz é classificação administrativa interna; não substitui avaliação de impacto. Relatórios permanecem no computador autorizado.

## V6.4 — Gestão editorial

Novo módulo no banco existente, sem migração destrutiva: título, campanha, referência pública HTTPS sem parâmetros ou fragmentos, data de revisão, próxima revisão, notas e status. Concluir requer fonte e datas válidas. O painel lista revisões previstas para hoje ou vencidas inclusive de conteúdos concluídos (revisões recorrentes). Exporta plano editorial JSON e inclui indicadores agregados no CSV. Não busca URLs no servidor, não modifica arquivos públicos, não publica, não aprova conteúdo médico; a alteração de conteúdo continua por revisão de código e testes. Não inserir dados pessoais nem segredos. O painel continua restrito ao loopback.
