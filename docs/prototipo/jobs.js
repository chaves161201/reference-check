(function(){
const C={
nu:{n:'Nubank',c:'#820ad1',s:'nu',size:'5.000+',cat:'Fintech',city:'São Paulo',resp:24,about:'Banco digital com mais de 100 milhões de clientes na América Latina.'},
if:{n:'iFood',c:'#ea1d2c',s:'if',size:'5.000+',cat:'Marketplace',city:'Osasco',resp:48,about:'Maior plataforma de delivery da América Latina.'},
qa:{n:'QuintoAndar',c:'#3c64f4',s:'qa',size:'1.001 a 5.000',cat:'Proptech',city:'São Paulo',resp:36,about:'Plataforma de aluguel e compra de imóveis.'},
st:{n:'Stone',c:'#00a868',s:'st',size:'5.000+',cat:'Fintech',city:'Rio de Janeiro',resp:48,about:'Soluções de pagamento e banco para empreendedores.'},
cw:{n:'CloudWalk',c:'#1a1a2e',s:'cw',size:'1.001 a 5.000',cat:'Fintech',city:'São Paulo',resp:72,about:'Infraestrutura de pagamentos com foco em IA.'},
ve:{n:'Vtex',c:'#f71963',s:'vt',size:'1.001 a 5.000',cat:'SaaS B2B',city:'Rio de Janeiro',resp:48,about:'Plataforma de comércio digital para grandes marcas.'},
ra:{n:'RD Station',c:'#19c1ce',s:'rd',size:'1.001 a 5.000',cat:'SaaS B2B',city:'Florianópolis',resp:24,about:'Software de marketing e vendas para PMEs.'},
ma:{n:'Magalu',c:'#0086ff',s:'mg',size:'5.000+',cat:'E-commerce',city:'São Paulo',resp:96,about:'Varejo e marketplace com operação digital.'},
al:{n:'Alice',c:'#be0380',s:'al',size:'201 a 1.000',cat:'Healthtech',city:'São Paulo',resp:24,about:'Plano de saúde com atenção primária digital.'},
tr:{n:'Tractian',c:'#2b5cff',s:'tc',size:'201 a 1.000',cat:'Indústria / IoT',city:'São Paulo',resp:24,about:'Sensores e software de manutenção industrial.'},
ca:{n:'Cora',c:'#fe3e6d',s:'co',size:'201 a 1.000',cat:'Fintech',city:'Belo Horizonte',resp:48,about:'Conta digital para pequenas empresas.'},
dk:{n:'Dock',c:'#111',s:'dk',size:'1.001 a 5.000',cat:'Fintech',city:'São Paulo',resp:72,about:'Infraestrutura de cartões e banking as a service.'},
ze:{n:'Zé Delivery',c:'#ffc700',s:'zé',size:'201 a 1.000',cat:'Marketplace',city:'São Paulo',resp:48,about:'Delivery de bebidas geladas.'},
la:{n:'Lacrei',c:'#018762',s:'lc',size:'1 a 50',cat:'Healthtech',city:'Recife',resp:24,about:'Saúde inclusiva para a comunidade LGBTQIAPN+.'},
re:{n:'Revolut',c:'#191c1f',s:'re',size:'5.000+',cat:'Fintech',city:'Lisboa',resp:72,about:'App financeiro global com mais de 40 milhões de clientes.'},
wl:{n:'Wellhub',c:'#e8473d',s:'wh',size:'1.001 a 5.000',cat:'Healthtech',city:'Cidade do México',resp:48,about:'Benefício corporativo de bem-estar.'}};
const B=[
['nu','Backend Sênior, Plataforma de Crédito','Sênior','Híbrido',25,4000,['Go','Kafka','AWS'],0,2,1],
['if','Backend Sênior, Logística','Sênior','Remoto',23,3000,['Kotlin','AWS'],0,5,0],
['cw','Backend Pleno, Pagamentos','Pleno','Presencial',16,2000,['Elixir','Postgres'],0,1,0],
['ve','Backend Sênior, Checkout','Sênior','Remoto',21,0,['Node.js','TypeScript'],1,3,0],
['ra','Backend Pleno, Automação','Pleno','Híbrido',14,1500,['Ruby','Rails'],0,7,0],
['ma','Backend Especialista, Busca','Especialista','Híbrido',30,5000,['Java','Elasticsearch'],0,4,0],
['al','Backend Sênior, Plataforma de Saúde','Sênior','Remoto',24,3500,['Python','Django'],1,2,1],
['tr','Backend Pleno, IoT','Pleno','Presencial',15,2500,['Go','TimescaleDB'],0,6,0],
['ca','Backend Júnior, Conta PJ','Júnior','Híbrido',8,1000,['Kotlin','Spring'],0,9,0],
['dk','Tech Lead Backend, Cartões','Tech Lead','Remoto',32,6000,['Java','AWS'],1,3,1],
['ze','Backend Pleno, Pedidos','Pleno','Remoto',15,2000,['Node.js','MongoDB'],0,10,0],
['la','Backend Pleno, Agenda','Pleno','Remoto',11,0,['Python','FastAPI'],0,12,0],
['re','Backend Engineer, Payments','Sênior','Híbrido',40,9000,['Java','Kotlin'],1,1,1],
['st','Backend Sênior, Antifraude','Sênior','Híbrido',24,3000,['Python','Go'],0,8,0]];
const J={};B.forEach((b,i)=>J['b'+i]={co:b[0],title:b[1],sen:b[2],mod:b[3],sal:b[4],bon:b[5],stack:b[6],eng:b[7],days:b[8],exc:b[9],cur:'R$'});
J.v2={co:'re',title:'Engineering Manager, Payments',sen:'Gestão',mod:'Híbrido',sal:95,bon:2000,stack:['Java','Kotlin','AWS'],eng:1,days:1,exc:1,cur:'€',city:'Lisboa',salTxt:'€ 85 a 105 mil por ano'};
J.v3={co:'qa',title:'Product Designer Pleno, Aluguel',sen:'Pleno',mod:'Remoto',sal:16,bon:0,stack:['Figma','Pesquisa','Design system'],eng:0,days:3,exc:0,cur:'R$'};
J.v4={co:'wl',title:'Data Engineer, Partnerships',sen:'Pleno',mod:'Presencial',sal:6,bon:0,stack:['Spark','dbt','BigQuery'],eng:1,days:4,exc:0,cur:'US$',salTxt:'US$ 5 a 7 mil por mês'};
window.TWC=C;window.TWJ=J;})();
