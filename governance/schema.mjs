export const checklist=[
 ['controller','Identificar controlador e canal de privacidade','Arts. 9 e 41'],
 ['inventory','Mapear operações e fornecedores','Art. 37'],
 ['bases','Documentar finalidades e bases legais','Arts. 6, 7 e 11'],
 ['notice','Revisar política e inventário de tecnologias','Arts. 6 e 9'],
 ['rights','Definir procedimento de direitos do titular','Arts. 18 a 20'],
 ['retention','Definir retenção e descarte','Arts. 15 e 16'],
 ['security','Validar segurança, acessos e backups','Arts. 46 a 49'],
 ['transfers','Avaliar transferência internacional e contratos','Arts. 33 a 36'],
 ['incident','Estabelecer resposta a incidentes','Art. 48'],
 ['review','Revisar evidências e governança periodicamente','Art. 50']
];
export const editorialCampaigns=['Saúde 365','Outubro Rosa','Novembro Azul','Dezembro Vermelho','Dezembro Laranja','Privacidade'];
export const types={
 editorial:{title:'Gestão editorial',fields:[['title','Título do conteúdo'],['campaign','Campanha'],['sourceUrl','Endereço público da referência'],['reviewed','Data da revisão'],['nextReview','Próxima revisão'],['notes','Notas editoriais sem dados pessoais']]},
 inventory:{title:'Inventário de tratamento',fields:[['title','Operação'],['purpose','Finalidade'],['basis','Base legal (a validar)'],['retention','Retenção'],['recipient','Destinatário / categoria']]},
 risk:{title:'Gestão de riscos',fields:[['title','Risco'],['likelihood','Probabilidade'],['impact','Impacto'],['mitigation','Mitigação']]},
 incident:{title:'Registro interno de incidentes',fields:[['title','Categoria ou resumo sem identificação'],['detected','Data de identificação'],['severity','Gravidade preliminar'],['action','Medidas e avaliação']]},
 request:{title:'Registro interno de direitos',fields:[['title','Categoria do pedido (sem identificação)'],['received','Data de recebimento'],['deadline','Prazo definido após avaliação'],['action','Encaminhamento sem dados pessoais']]}
};
export const statuses=['Pendente','Em análise','Em andamento','Concluído'];
export function validDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value&&value.slice(0,4)!=='0000'}
export function validate(type,input){
 if(!Object.hasOwn(types,type)||!input||typeof input!=='object'||Array.isArray(input))throw Error('Tipo inválido');
 const result={};for(const [key] of types[type].fields){
  if(typeof input[key]!=='string')throw Error('Campo inválido: '+key);
  const val=input[key].trim();if(val.length>500||key==='title'&&!val)throw Error('Tamanho inválido: '+key);
  if(['detected','received','deadline','reviewed','nextReview'].includes(key)&&val&&!validDate(val))throw Error('Data inválida');
  if(['likelihood','impact','severity'].includes(key)&&!['Baixa','Média','Alta'].includes(val))throw Error('Classificação inválida');
  result[key]=val;
 }
 if(type==='editorial'){
  if(!editorialCampaigns.includes(result.campaign))throw Error('Campanha inválida');
  if(result.sourceUrl){let url;try{url=new URL(result.sourceUrl)}catch{throw Error('Referência inválida')}if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw Error('Use uma URL HTTPS pública sem credenciais, parâmetros ou fragmentos');}
  if(result.reviewed&&result.nextReview&&result.nextReview<result.reviewed)throw Error('Próxima revisão anterior à revisão realizada');
  if(input.status==='Concluído'&&(!result.sourceUrl||!result.reviewed||!result.nextReview))throw Error('Informe referência, revisão e próxima revisão antes de concluir');
 }
 if(type==='request'&&result.received&&result.deadline&&result.deadline<result.received)throw Error('Prazo anterior ao recebimento');
 if(!statuses.includes(input.status))throw Error('Status inválido');result.status=input.status;return result;
}
