// Conteúdo estático, revisável. Datas de referência explícitas; não há consulta automática a APIs.
export const sources = {
 hiv: {name:'Ministério da Saúde · Boletim HIV/Aids 2025',url:'https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/boletins/epidemiologicos/especiais/2025/boletim-epidemiologico-de-hiv-e-aids-numero-especial-dez-2025.pdf/view'},
 mortality:{name:'Ministério da Saúde · Mortalidade por Aids',url:'https://www.gov.br/saude/pt-br/assuntos/noticias/2025/dezembro/brasil-elimina-transmissao-vertical-do-hiv-da-mae-para-o-bebe-e-alcanca-menor-taxa-de-mortalidade-dos-ultimos-anos'},
 inca:{name:'INCA · Estimativa 2026–2028',url:'https://www.gov.br/inca/pt-br/assuntos/cancer/numeros/estimativa/estado-capital/brasil'},
 combined:{name:'Ministério da Saúde · Prevenção combinada',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada'},
 prep:{name:'Ministério da Saúde · PrEP',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/prep-profilaxia-pre-exposicao/prep-profilaxia-pre-exposicao'},
 pep:{name:'Ministério da Saúde · PEP',url:'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/pep'},
 uu:{name:'Ministério da Saúde · Tratamento como prevenção',url:'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/tratamento-como-prevencao'},
 hivinfo:{name:'Ministério da Saúde · HIV/Aids',url:'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/aids-hiv'},
 melanoma:{name:'INCA · Melanoma e regra ABCDE',url:'https://www.gov.br/inca/pt-br/assuntos/cancer/tipos/pele-melanoma/versao-para-populacao'},
 skin:{name:'Ministério da Saúde · Câncer de pele',url:'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/c/cancer-de-pele'},
 sbd:{name:'SBD · Dezembro Laranja',url:'https://www.sbd.org.br/category/dezembro-laranja/'},
 sus:{name:'Ministério da Saúde · Canais de atendimento',url:'https://www.gov.br/saude/pt-br/canais-de-atendimento/canais-de-atendimento'}
};
export const modes={
 both:{label:'Ambos',tag:'DUAS CAUSAS. UM PROPÓSITO.',title:'Cuidar da vida é um gesto de <em>amor.</em>',description:'Neste dezembro, a informação é nossa maior aliada. Vamos juntos prevenir o HIV, outras ISTs e o câncer de pele — com ciência, respeito e acolhimento.',stats:['aids','nonmelanoma']},
 red:{label:'Vermelho',tag:'DEZEMBRO VERMELHO',title:'Prevenir é cuidar. <em>Informar é amar.</em>',description:'Conheça as formas de prevenção do HIV e outras ISTs. Testagem, tratamento e informação combatem o preconceito e protegem vidas.',stats:['aids','mortality']},
 orange:{label:'Laranja',tag:'DEZEMBRO LARANJA',title:'Sua pele conta histórias. <em>Proteja a sua.</em>',description:'A proteção solar e a atenção aos sinais da pele ajudam a prevenir e identificar precocemente o câncer de pele. Cuide-se todos os dias.',stats:['nonmelanoma','melanoma']}
};
export const stats=[
 {id:'aids',theme:'red',value:'36.955',title:'Casos de Aids',description:'Casos registrados no Brasil em 2024. HIV e Aids não são sinônimos.',period:'Brasil · 2024',source:'hiv',icon:'activity'},
 {id:'mortality',theme:'red',value:'−13%',title:'Óbitos por Aids',description:'Redução no número de mortes entre 2023 e 2024. Tratamento e acesso ao cuidado são fundamentais.',period:'Brasil · 2023–2024',source:'mortality',icon:'trending-down'},
 {id:'nonmelanoma',theme:'orange',value:'263.280',title:'Câncer de pele não melanoma',description:'Novos casos estimados por ano no triênio 2026–2028. É o câncer mais frequente no país.',period:'Brasil · estimativa anual 2026–2028',source:'inca',icon:'sun'},
 {id:'melanoma',theme:'orange',value:'9.360',title:'Melanoma',description:'Novos casos estimados anualmente no triênio. A identificação precoce é essencial para melhores resultados.',period:'Brasil · estimativa anual 2026–2028',source:'inca',icon:'scan'}
];
export const guides={
 red:{label:'Dezembro Vermelho',title:'Prevenção combinada',intro:'Não existe um único jeito de se proteger. Combine estratégias conforme sua realidade e orientação da equipe de saúde.',items:[
 {icon:'shield-check',title:'Preservativos',text:'Use camisinha interna ou externa em relações sexuais, com lubrificante compatível. Ajuda a prevenir HIV e outras ISTs.',source:'combined'},
 {icon:'pill',title:'PrEP',text:'Profilaxia antes da exposição ao HIV, indicada após avaliação profissional. Não protege das outras ISTs.',source:'prep'},
 {icon:'clock',title:'PEP · atendimento urgente',text:'Após possível exposição, procure atendimento o quanto antes: a PEP deve começar em até 72 horas e dura 28 dias.',source:'pep'},
 {icon:'test-tube',title:'Testagem',text:'Faça testes de HIV e outras ISTs conforme orientação. O SUS disponibiliza testagem gratuita. A janela diagnóstica deve ser avaliada.',source:'hivinfo'},
 {icon:'heart-handshake',title:'I = I',text:'Pessoas com HIV em tratamento, com carga viral indetectável de forma sustentada, não transmitem HIV por via sexual. Mantenha o acompanhamento.',source:'uu'},
 {icon:'syringe',title:'Vacinação e cuidado',text:'Verifique vacinas contra hepatite B e HPV conforme critérios do SUS. Não compartilhe agulhas ou seringas.',source:'combined'}]},
 orange:{label:'Dezembro Laranja',title:'Proteção solar diária',intro:'Radiação ultravioleta pode atingir a pele mesmo em dias nublados. Proteção é necessária o ano todo, em todos os tons de pele.',items:[
 {icon:'sun',title:'FPS 30 ou mais',text:'Escolha filtro de amplo espectro UVA/UVB. Aplique generosamente antes de sair, seguindo o rótulo, sem esquecer orelhas, pescoço e mãos.',source:'sbd'},
 {icon:'clock',title:'Evite o sol intenso',text:'Reduza a exposição entre 10h e 16h. Procure sombra, inclusive quando o tempo estiver nublado.',source:'skin'},
 {icon:'repeat',title:'Reaplique a proteção',text:'Durante exposição, reaplique a cada duas horas e após nadar, suar muito ou secar-se com toalha, conforme o rótulo.',source:'skin'},
 {icon:'shield-check',title:'Barreiras físicas',text:'Use chapéu de abas largas, roupas protetoras, óculos com proteção UV e sombra. O protetor não substitui essas medidas.',source:'skin'}]}
};
export const abcde=[
 {letter:'A',title:'Assimetria',text:'Uma metade é diferente da outra.',shape:'a'},
 {letter:'B',title:'Bordas',text:'Contornos irregulares ou pouco definidos.',shape:'b'},
 {letter:'C',title:'Cor',text:'Mais de uma tonalidade na mesma lesão.',shape:'c'},
 {letter:'D',title:'Diâmetro',text:'Maior que 6 mm pode ser um alerta; lesões menores também merecem atenção.',shape:'d'},
 {letter:'E',title:'Evolução',text:'Mudanças de tamanho, forma, cor ou sintomas.',shape:'e'}
];
export const questions=[
 {id:'r1',theme:'red',claim:'HIV pode ser transmitido por abraços ou aperto de mão.',answer:false,explanation:'Contato social cotidiano não transmite HIV. Conviver, abraçar e compartilhar espaços é seguro.',source:'hivinfo'},
 {id:'r2',theme:'red',claim:'A PEP deve ser iniciada em até 72 horas após possível exposição ao HIV.',answer:true,explanation:'É uma medida de urgência. Procure atendimento imediatamente, idealmente nas primeiras horas.',source:'pep'},
 {id:'r3',theme:'red',claim:'Carga viral indetectável sustentada impede a transmissão sexual do HIV.',answer:true,explanation:'Com tratamento eficaz e acompanhamento regular, I = I. Isso não protege contra outras ISTs.',source:'uu'},
 {id:'r4',theme:'red',claim:'A PrEP protege contra todas as ISTs.',answer:false,explanation:'A PrEP previne HIV. Preservativos, vacinação e testagem integram outras medidas de prevenção.',source:'prep'},
 {id:'o1',theme:'orange',claim:'Em dias nublados não é necessário usar proteção solar.',answer:false,explanation:'A radiação UV atravessa nuvens. Use medidas de proteção também nesses dias.',source:'skin'},
 {id:'o2',theme:'orange',claim:'Uma pinta que muda de cor ou formato merece avaliação.',answer:true,explanation:'Mudanças são sinais de alerta. Procure avaliação, mesmo se a pinta for pequena.',source:'melanoma'},
 {id:'o3',theme:'orange',claim:'O protetor solar deve ser reaplicado durante a exposição.',answer:true,explanation:'Reaplique a cada duas horas e após suor intenso ou banho, seguindo o rótulo.',source:'skin'},
 {id:'o4',theme:'orange',claim:'Pessoas com pele escura não precisam se proteger do sol.',answer:false,explanation:'O câncer de pele pode ocorrer em qualquer tom de pele. Todas as pessoas se beneficiam da proteção.',source:'skin'}
];
export const help=[
 {theme:'both',icon:'map-pin',title:'Unidade Básica de Saúde (UBS)',text:'Porta de entrada do SUS. Procure sua unidade de referência para orientação, avaliação e encaminhamento quando necessário.',url:'https://www.gov.br/saude/pt-br',link:'Portal do Ministério da Saúde'},
 {theme:'red',icon:'test-tube',title:'CTA · Testagem e aconselhamento',text:'Busque testagem gratuita e sigilosa de HIV e outras ISTs, aconselhamento e acesso à prevenção.',url:sources.combined.url,link:'Conheça a prevenção combinada'},
 {theme:'red',icon:'clock',title:'Atendimento para PEP',text:'Se houve exposição de risco nas últimas 72 horas, procure imediatamente um serviço que ofereça PEP ou pronto atendimento para orientação.',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/painel-pep',link:'Encontre um serviço de PEP'},
 {theme:'orange',icon:'stethoscope',title:'Avaliação dermatológica',text:'Lesão que muda, sangra ou não cicatriza? Procure uma UBS ou dermatologista. O localizador SBD também inclui atendimento privado.',url:'https://www.sbd.org.br/',link:'Acesse a SBD'}
];

export const faq=[
 {theme:'red',question:'Qual é a diferença entre HIV e Aids?',answer:'HIV é o vírus. Aids é uma fase avançada da infecção, que pode ser evitada com diagnóstico e tratamento adequados.',source:'hivinfo'},
 {theme:'red',question:'O teste de HIV é gratuito?',answer:'Sim. O SUS oferece testes de HIV e outras ISTs. Uma equipe de saúde orienta sobre a janela diagnóstica e a necessidade de repetir o exame.',source:'hivinfo'},
 {theme:'red',question:'Quando procurar PEP?',answer:'Após possível exposição ao HIV, procure atendimento imediatamente. O início deve ocorrer em até 72 horas; não espere sintomas.',source:'pep'},
 {theme:'red',question:'Quem pode usar PrEP?',answer:'Uma equipe de saúde avalia a indicação individual. A PrEP previne HIV, mas não outras ISTs.',source:'prep'},
 {theme:'orange',question:'Preciso me proteger em dias nublados?',answer:'Sim. A radiação ultravioleta pode atingir a pele mesmo com nuvens. Combine sombra, roupas e protetor solar.',source:'skin'},
 {theme:'orange',question:'Qual FPS devo escolher?',answer:'Use protetor de amplo espectro, com FPS 30 ou superior. Reaplique conforme o rótulo, especialmente durante exposição e após banho ou suor intenso.',source:'skin'},
 {theme:'orange',question:'Toda pinta suspeita é câncer?',answer:'Não. A regra ABCDE ajuda a perceber sinais de alerta, mas somente a avaliação profissional pode esclarecer a causa da lesão.',source:'melanoma'},
 {theme:'orange',question:'Pessoas de pele escura também precisam de proteção?',answer:'Sim. O câncer de pele pode ocorrer em todos os tons de pele. Proteção solar e atenção a alterações são importantes para todas as pessoas.',source:'skin'}
];
export const materials=[
 {theme:'red',title:'Materiais sobre HIV e Aids',description:'Publicações e materiais informativos do Ministério da Saúde.',url:'https://www.gov.br/aids/pt-br/assuntos/hiv-aids/materiais-informativos'},
 {theme:'red',title:'Materiais sobre PrEP',description:'Orientações e materiais de prevenção combinada.',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/prep-profilaxia-pre-exposicao/materiais-informativos-prep'},
 {theme:'orange',title:'Proteção contra o câncer de pele',description:'Orientações educativas do INCA sobre exposição solar.',url:'https://www.gov.br/inca/pt-br/assuntos/causas-e-prevencao-do-cancer/exposicao-solar/como-se-proteger-do-cancer-de-pele'},
 {theme:'orange',title:'Melanoma e sinais de alerta',description:'Informação para a população, incluindo a regra ABCDE.',url:sources.melanoma.url}
];
export const quickCare=[
 {theme:'red',title:'Preciso de PEP',description:'Possível exposição ao HIV? Procure atendimento agora, em até 72 horas.',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/painel-pep',icon:'clock'},
 {theme:'red',title:'Quero realizar um teste',description:'Testagem e orientação gratuitas pelo SUS.',url:sources.hivinfo.url,icon:'test-tube'},
 {theme:'red',title:'Quero conhecer a PrEP',description:'Consulte os serviços de prevenção do HIV.',url:'https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/prep-profilaxia-pre-exposicao/onde-encontrar-a-prep',icon:'pill'},
 {theme:'orange',title:'Notei uma alteração na pele',description:'Procure uma UBS ou dermatologista para avaliação.',url:sources.melanoma.url,icon:'scan'}
];
