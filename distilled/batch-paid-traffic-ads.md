# Batch: Paid Traffic & Ads — Meta ads, pixel, creative testing, scaling

> Theme slug: `paid-traffic-ads` — distilled from 24 sources.

## Extraction by Concept

### 1. Pixel Conditioning (o pixel é uma prediction machine com recency bias)
**Core Framework:** Pixel Conditioning
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Todo ad platform usa um pixel que coleta dados de ações do usuário e devolve pro algoritmo prever pra quem mostrar o anúncio a seguir. O insight central: o pixel opera com recency bias — pesa dados recentes mais do que histórico. Se você deixa brokies (tire-kickers, unqualified) dispararem eventos, você literalmente treina o algoritmo a achar mais gente unqualified. Quando você impede sistematicamente que unqualified atinjam o pixel e só deixa qualified prospects dispararem o evento, o pixel aprende a achar mais gente igual. Depois de uma conditioning window você chega ao que Jeremy chama de 'glory land', onde salespeople viram cashiers processando pedidos.

**Key Advisory Questions:**
- "Que percentual dos seus leads é realmente qualified?"
- "Qual standard event você está otimizando hoje?"
- "Seu pixel está limpo, contaminado ou parcialmente condicionado?"

**Actionable Techniques:**
1. Só otimizar para standard events de alta intenção (Schedule, Purchase), nunca ViewContent ou Lead sem filtro
2. Passar dados qualified-only pro pixel para reeducá-lo via recency bias
3. Diagnosticar cenário: Fresh Start / Contaminated / Partially Conditioned / Well-Conditioned-Scaling antes de agir
4. Reconditioning: separar tráfego para páginas diferentes após a qualifying action

**Signature Phrases:**
- "the pixel is a prediction machine"
- "the pixel operates on recency bias"
- "you are conditioning your pixel to attract garbage"
- "glory land"
- "your salespeople become cashiers processing orders"

---

### 2. Broky Bait (pergunta qualificadora que filtra antes do evento do pixel)
**Core Framework:** Broky Bait
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Broky bait é o termo de Jeremy para uma qualifying question no funil que separa qualified de unqualified ANTES do pixel event disparar. O usuário preenche o form incluindo a broky bait question; conditional logic roteia: qualified path vai pra confirmation page que É pixelada (evento dispara), unqualified path vai pra confirmation page que NÃO é pixelada (o pixel nunca sabe que a pessoa existiu). 'The pixel only learns from what it can see.' Sem isso você está ativamente envenenando seu pixel. Exemplos de pergunta variam por funnel type (call, webinar, opt-in, purchase).

**Key Advisory Questions:**
- "Qual a pergunta mais preditiva que separa buyers de non-buyers nas suas calls?"
- "Qualified e unqualified vão pra mesma página ou páginas diferentes?"

**Actionable Techniques:**
1. call funnel: 'Our program is an investment of $X. Are you prepared to invest at that level if the call makes sense?' Yes/No
2. Usar CAPI (Conversions API) server-side para mandar o evento só de qualified leads
3. Instalar o standard event APENAS na qualified thank-you page
4. A/B testar o wording da broky bait como se fosse ad copy
5. Broky downsell: rotear brokies pra junior closers vendendo um produto de $5.000 (liquidou $30K-$50K/semana num caso)

**Signature Phrases:**
- "broky bait"
- "the pixel only learns from what it can see"
- "by making unqualified people invisible to the pixel, you train it to find more qualified people"
- "broky bait is non-negotiable"

---

### 3. The Bucket System e a Conditioning Window (glory land)
**Core Framework:** Bucket System
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Jeremy visualiza o comportamento do algoritmo como prediction batches (buckets) de ~100.000 pessoas cada. Bucket 1 pode ter qualified (resultados ótimos), Bucket 2 unqualified (custo sobe), Bucket 3 misto — parece caótico. A maioria entra em pânico no Bucket 2 e nunca chega ao Bucket 4, onde o pixel acumulou dados qualified suficientes pra consistentemente mirar as pessoas certas. Ao implementar broky bait, o cost per result em Ads Manager SOBE porque agora você só conta qualified — não é aumento real de custo, é sua visibilidade da realidade. Exemplo: 100 leads/dia a $1, só 5 qualified = real CPQL de $20, não $1. Você deve aguentar a conditioning window de 2-4 semanas.

**Key Advisory Questions:**
- "Faz menos de 4 semanas que você implementou broky bait?"
- "Você consegue sustentar esse spend pela conditioning window sem fazer reactive changes?"

**Actionable Techniques:**
1. Não fazer mudanças reativas durante a conditioning window; usar o diagnostic checklist (evento dispara só na qualified page? routing testado?)
2. Orçar a conditioning: call funnel $700-$4.200 em 2-3 semanas; webinar high-spend $7.000-$14.000 em 1-2 semanas
3. Aguentar CPR inflado até o pixel recalibrar

**Signature Phrases:**
- "prediction batches"
- "Bucket 4"
- "this is not a real cost increase"
- "Your cost per result was always higher than you thought"
- "the conditioning window is mandatory"

---

### 4. Conversion Ladder e o threshold de 50 conversões/semana (learning phase)
**Core Framework:** 3-Tier Conversion Ladder
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Toda plataforma tem uma learning phase; a regra geral (docs do Meta) é ~50 conversões/semana no standard event escolhido pro algoritmo otimizar bem. Abaixo disso, a plataforma está adivinhando. Isso força uma conversion ladder de 3 tiers: Tier 1 Awareness (ViewContent, Lead, CompleteRegistration — alto volume, baixo quality signal, SEMPRE com broky bait); Tier 2 Engagement (Schedule, InitiateCheckout); Tier 3 Revenue (Purchase, eventos custom 'Deal Closed'). Você começa no tier de maior volume e gradua pra cima quando bate 50+/semana sustentado por 2+ semanas. Prefira standard events a custom conversions porque eles acessam o database massivo de comportamento da plataforma.

**Key Advisory Questions:**
- "Quantas conversões/semana você tem em cada evento?"
- "Que nível de spend você precisaria pra bater 50/semana no próximo tier?"

**Actionable Techniques:**
1. Rodar tiers simultaneamente ao graduar (70% no tier provado, 30% no tier de teste)
2. Só graduar após 2 semanas de 50+/semana consistente
3. Usar custom conversion apenas como ponte temporária durante reconditioning

**Signature Phrases:**
- "50 conversions/week exits the learning phase"
- "Prefer standard events over custom conversions"
- "conversion ladder"

---

### 5. Value-Based Optimization (passar o valor real da compra pro pixel)
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Se você vende em price points diferentes ou deal sizes variam, deve passar o purchase amount real de volta pro pixel — não só um sinal binário 'purchase happened'. Com um value parameter, o algoritmo otimiza não só por probabilidade de compra mas por purchase VALUE, mirando gente parecida com seus higher-value buyers. Passar $0 ou número estático baixo faz o algoritmo não diferenciar um buyer de $500 de um de $50.000. Para call funnels onde a venda é off-platform, use offline conversion tracking (Facebook Conversions API, Google Offline Conversion Import) mandando o deal value real após fechar.

**Key Advisory Questions:**
- "Você tem um preço só ou múltiplos price points?"
- "As vendas acontecem on-platform (checkout) ou off-platform (calls)?"

**Actionable Techniques:**
1. Passar full contract value em payment plans, não só a primeira parcela
2. Enviar refund events (Meta via CAPI) pro algoritmo de-priorizar perfis que dão refund
3. Passar LTV em vez de transaction value quando disponível

**Signature Phrases:**
- "Always pass real purchase values"
- "an LTV-optimized pixel finds customers who stick around and buy repeatedly"

---

### 6. Case study $400K/mês: uma pergunta levou ROAS de 1.6x a 3.4x
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Cliente gastando $400K/mês num webinar funnel com produto direct-to-checkout de $3.500. A agência anterior rodava campanha CompleteRegistration SEM broky bait — todo registrante (qualified ou não) disparava o evento, e por meses o pixel acumulou dados de unqualified. ROAS deteriorou até 1.6x e a campanha de Purchase parou de gastar. O fix: uma única qualifying question no form de registro ('We are going to make an offer in this webinar that costs a few thousand dollars. Are you open to spending that amount if the offer makes sense?'). Quem respondia 'No' ainda assistia o webinar, mas o registro NÃO disparava CompleteRegistration. No webinar seguinte, ROAS pulou de 1.6x pra 3.4x e seguiu melhorando week over week.

**Key Advisory Questions:**
- "Sua campanha de registro tem algum filtro de qualificação antes do evento disparar?"

**Actionable Techniques:**
1. Adicionar uma única qualifying question com routing correto pode transformar retornos deteriorantes em compounding returns em escala

**Signature Phrases:**
- "ROAS jumped from 1.6x to 3.4x"
- "The framework works at scale"
- "One qualifying question, properly routed"

---

### 7. Audience Segmentation a partir de dados condicionados (lookalikes e broky exclusion)
**Source:** [Pixel Conditioning](https://jeremyhaynes.com/)

Depois que o pixel acumula dados qualified, a qualidade dos lookalikes é diretamente determinada pela qualidade do seed data — por isso condiciona-se o pixel primeiro. Construa Qualified Converters Lookalike (mín. 100 pessoas), Purchaser Lookalike, High-Value Purchaser Lookalike (top 25% por valor). Igualmente importantes são as exclusion audiences: Broky Exclusion (quem chegou na unqualified page) excluída de TODAS as campanhas, prospecting e retargeting. Nunca retarget quem falhou na broky bait — se reentrar e converter por irritação, contamina o pixel.

**Key Advisory Questions:**
- "Quantas qualified conversions você tem nos últimos 90 dias?"
- "Você está excluindo unqualified leads do seu targeting?"

**Actionable Techniques:**
1. Começar lookalike em 1% e expandir (1%→2%→3%) ao escalar
2. Refrescar seed audiences a cada 30-60 dias com dados frescos condicionados
3. Retargeting só dispara evento no qualified path (mesma broky bait routing)

**Signature Phrases:**
- "Contaminated seed = contaminated audience"
- "Always exclude brokies from retargeting"

---

### 8. Inner Peace at Scale (risk mitigation É a estratégia a $15K/dia)
**Source:** [Scaling Ads 15k Day](https://jeremyhaynes.com/)

Quando você gasta $15K/dia ($450K/mês), inner peace é a prioridade #1 — é mais que o salário de um cirurgião ou banqueiro de Wall Street saindo em ad spend todo mês. Um único dia offline impacta visivelmente os números. Toda estratégia responde 'What would give me inner peace?': conta não sendo desligada aleatoriamente, pixel não sendo bricked, domínio não bloqueado sem backup, payment method não falhando, campanhas diversificadas pra que um fatigue event não derrube tudo. Jeremy compara com seguros da vida real (carro, saúde, vida, negócio) — a $450K/mês você precisa do equivalente publicitário de seguro em cada failure point.

**Key Advisory Questions:**
- "Se seu domínio principal fosse bloqueado hoje, quanto tempo até voltar online?"
- "O que aconteceria com seu spend se sua conta principal caísse?"

**Actionable Techniques:**
1. Filtrar toda decisão a $15K/dia pela lente 'what gives me inner peace?'
2. Tratar risk mitigation como a estratégia, não como opcional

**Signature Phrases:**
- "inner peace is the #1 priority"
- "What would give me inner peace?"
- "risk mitigation IS the strategy"
- "Never put all your eggs in one basket"

---

### 9. The Fox Tag e o Industry Ad Expert
**Source:** [Scaling Ads 15k Day](https://jeremyhaynes.com/)

O Fox Tag é uma tag interna do Facebook aplicada a uma ad account que desabilita a capacidade da IA de reprovar seus ads e de desabilitar a conta. NÃO protege contra domain blocks, Business Manager shutdowns, pixel violations ou payment failures. O caminho mais confiável é via um Facebook Industry Ad Expert — nível muito acima dos regular reps (que gerenciam 90-120 anunciantes; 'nine out of 10 of yall, youre not that great'). Industry Ad Experts são atribuídos a quem gasta $1M+/mês por 6 meses consecutivos (como negócio ou coletivamente via agência), trabalham com ~10 pessoas por vez e têm alta probabilidade de ligar o Fox Tag. Eles dão acesso a features alpha/beta e têm incentivo interno atrelado ao crescimento do seu spend.

**Key Advisory Questions:**
- "Você tem um Facebook rep? Qual nível?"
- "Qual seu caminho pra $1M/mês em spend coletivo?"

**Actionable Techniques:**
1. Buscar o Fox Tag através de uma agência que já tenha Industry Ad Expert (caminho realista para quem não gasta $1M/mês)
2. Outras plataformas têm tags equivalentes de 'trusted advertiser' (TikTok, Google)

**Signature Phrases:**
- "Fox Tag"
- "Industry Ad Expert"
- "The Fox Tag is powerful but limited"
- "nine out of 10 of yall, youre not that great at what you do"

---

### 10. Infraestrutura de risk mitigation: múltiplos domínios, 3 Business Managers, múltiplos pixels, backup pages, payment diversification
**Source:** [Scaling Ads 15k Day](https://jeremyhaynes.com/)

A $15K/dia você constrói redundância em cada failure point. Múltiplos domínios: versões idênticas do funil em domínios diferentes, ociosas, prontas pra ativar se o principal for bloqueado (um domain block custa 72h-2 semanas de scramble, $45.000+ em spend a manter). 3 Business Managers no mínimo (um BM é como uma pasta gigante que contém ad accounts, pages, pixels) — se cai e não volta, tudo dentro some, e uma conta nova volta a limites de $50-$500/dia. Um pixel por Business Manager (nunca vários no mesmo BM), TODOS instalados em TODOS os funis pra coletarem os mesmos dados simultaneamente. Backup pages prontas pra rotacionar. Payment: múltiplos points credit cards + Facebook Invoicing (Net 30) — mas pague em dia ou nunca mais consegue invoicing.

**Key Advisory Questions:**
- "Quantos pixels você roda e estão no mesmo BM ou separados?"
- "Como você paga seus ads e quantos payment methods tem?"

**Actionable Techniques:**
1. Deixar backup funnels ociosos em domínios separados prontos pra ativação imediata
2. Um pixel por BM, cross-instalado em todos os funis pra que dois assumam se um morrer
3. Manter contas secundárias 'warm' e 'seasoned' com $500-$1.000/dia
4. Documentar um Emergency Playbook (domínio bloqueado, BM caído, pixel morto, page desabilitada, payment falhou)

**Signature Phrases:**
- "think of a Business Manager as a giant folder"
- "one Business Manager, one pixel, one domain, one page, one payment method, one campaign = maximum risk"
- "kept warm and seasoned"

---

### 11. Foundation Campaigns e o conceito de ceiling
**Core Framework:** Foundation Campaigns
**Source:** [Scaling Ads 15k Day](https://jeremyhaynes.com/)

Foundation Campaigns são o núcleo do ad spend estável e escalável — os winners provados que formam a base. Cada campanha tem um natural ceiling: ponto onde spend adicional só infla o cost per result sem produzir mais resultados (spend sobe, volume de resultado achata). O ceiling varia por audience size, ad hook, funnel strategy e messaging. O objetivo a $15K/dia é achar o máximo de Foundation Campaigns, escalar cada uma até seu teto, e gerenciar creative fatigue com refreshes. Rode um split inicial 50/50 entre Foundation e testing/content, evoluindo para 70/30 ou 80/20 conforme achar mais winners — o que sobe o ROAS.

**Key Advisory Questions:**
- "Quais campanhas atuais você consideraria Foundation Campaigns?"
- "Qual o ceiling aproximado de cada uma (max daily spend antes de degradar)?"
- "Quando foi a última vez que você achou um novo winner via testing?"

**Actionable Techniques:**
1. Testing-to-Foundation Pipeline: lançar testes, cortar flops rápido, mover winners que batem ceiling pro balde Foundation
2. Refrescar creatives fatigados com os mesmos hooks em novo formato
3. Todo teste existe pra potencialmente virar Foundation Campaign

**Signature Phrases:**
- "Foundation Campaigns"
- "natural ceiling"
- "just kind of spinning the wheels"
- "Foundation Campaigns are what you build on"

---

### 12. Optimization Blitz e o Bottleneck Framework
**Core Framework:** Optimization Blitz
**Source:** [Scaling Ads 15k Day](https://jeremyhaynes.com/)

Às vezes você precisa PARAR de escalar e otimizar tudo. Optimization Blitzes são janelas predefinidas de 15 dias onde você congela o scaling e faz um audit profundo de todo bottleneck. A cada $5K/mês uma ineficiência de 5% mal importa; a $450K/mês, os mesmos 5% custam $200.000+/mês. Bottlenecks no TOPO do funil (CTR, ad engagement, landing page) são os mais danosos porque compõem em cada estatística seguinte. Exemplo matemático: ir de 1% pra 2% de CTR a $450K/mês com 2:1 ROAS corta cada custo pela metade, dobra o tráfego, dobra o ROAS — vira $900K bruto em $1.8M. Um gap de $900.000 de um único ponto percentual. Também deixa operações alcançarem o crescimento (novos hires levam ciclos de semanas).

**Key Advisory Questions:**
- "Onde no funil está o maior drop-off?"
- "Quando foi seu último audit estatístico completo?"
- "Sua operação está aguentando o volume ou afogando?"

**Actionable Techniques:**
1. Freezar scaling por 15 dias e auditar 'every single statistic possible'
2. Priorizar bottlenecks do topo do funil pra baixo (maior impacto de receita)
3. Atrelar incentivos de KPI a cada membro/departamento responsável por estatísticas específicas
4. Evitar two-call closes ('terrible') — cada step é outro bottleneck potencial

**Signature Phrases:**
- "Optimization Blitz"
- "optimization blitzes are not anti-scaling — theyre pro-efficiency"
- "You dont always have to keep pressing the gas"
- "two-call closes are terrible"

---

### 13. Cost per X strategy + cost caps (cost per result goal)
**Core Framework:** Cost per X Strategy
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

A cost per X strategy é agressiva: se seu cost per result é $40 e você quer 10 leads a mais amanhã, adiciona $40 × 10 = $400 ao daily spend atual. É a maior probabilidade de spin out do cost per result — com automated bidding você se abre a quaisquer auctions. Para deixá-la mais segura, adicione cost caps: no adset level define o 'cost per result goal' (ex: $40). Isso limita os auction ranges — os auctions mais caros nem ficam disponíveis. Contraintuitivo mas fundamental no Meta: cost cap NÃO te dá lower quality traffic; só limita quais auctions você participa. Jeremy já rodou cost cap campaigns gastando six figures/dia a 2:1-3:1 ROAS sem queda de qualidade. Se o budget não é gasto todo, é sinal de que seus ads/página precisam fortalecer antes de desperdiçar dinheiro.

**Key Advisory Questions:**
- "Qual o cost per result máximo que você pode tolerar backando do seu minimum ROAS?"
- "O budget completo está sendo gasto dentro do seu desired cost range?"

**Actionable Techniques:**
1. Converter a campanha para cost cap / cost per result campaign definindo o custo máximo tolerável
2. Backar matematicamente o max cost per result a partir do minimum ROAS que você tolera
3. Se não vê spend, fortalecer ads (CTR) e página (conversão) antes de gastar

**Signature Phrases:**
- "cost per X strategy"
- "cost caps"
- "cost per result goal"
- "it doesn't get you lower quality traffic"
- "the true rorowaz is not revealed yet until you put some serious dollars behind it"

---

### 14. 10 to 30% rule, the Bully Method e o settling window
**Core Framework:** 10-30% Rule / Bully Method
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

A forma mais segura de escalar sem jogar a campanha de volta pra learning mode é a 10 to 30% rule: subir o daily budget 10-30% por vez. Bumps menores criam bumps menores no cost per result e settling windows mais curtos (o custo precisa de menos tempo pra estabilizar de volta). O settling window é dinâmico, não estático: quanto mais spend/dia, mais rápido o settling; menos spend/dia, mais longo. O erro do sauna manufacturer foi dobrar o budget de uma vez (cost per lead saltou 2.5x de $40 pra $100), viu descer pra $80-$90 e cortou prematuramente sem esperar estabilizar. O Bully Method (de Tim Bird, amigo de Jeremy) encoraja escalar 10-30% VÁRIAS vezes ao dia — se os custos seguram ao longo do dia, por que não jogar mais spend?

**Key Advisory Questions:**
- "Quanto tempo você segurou o spend maior antes de puxar de volta?"
- "O custo continuou descendo ou você cortou prematuramente?"

**Actionable Techniques:**
1. Escalar 10-30% por dia; se o custo segurar ao longo do dia, escalar múltiplas vezes no mesmo dia (Bully Method)
2. Após escalar, não tocar por 1-2 dias pra deixar estabilizar antes de escalar de novo
3. Esperar a sequência: escala agressiva → custo elevado → settling to true cost

**Signature Phrases:**
- "10 to 30% rule"
- "the bully method"
- "settling window"
- "signs of life"
- "you're time traveling"
- "the more that you spend per day, the faster the settling window is"

---

### 15. Pocket audiences e a needs-convinced audience
**Core Framework:** Pocket Audiences
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

Quando você gasta pouco (ex: $100/dia), a plataforma te coloca na frente das pessoas MAIS prováveis de converter — o 'pocket audience'. Não se sabe quantas pessoas há nesse pocket até escalar e claramente bater o teto onde cada dólar acima é gasto ineficientemente. Ao esgotar um pocket, você entra num outer perimeter de gente um pouco menos provável de converter e um pouco mais cara. O que define um pocket audience é: a messaging que você usa, o funil pra onde você manda, e a pixel conditioning (o que você otimiza). Mudar qualquer um desses abre um novo pocket audience. Além dos pockets vem a 'needs convinced audience' — gente que precisa ser persuadida, exigindo geralmente um webinar funnel como content mechanism.

**Key Advisory Questions:**
- "Você bateu o ceiling do pocket ou ainda há espaço?"
- "Seu custo subiu porque saiu do pocket ou por como você escalou?"

**Actionable Techniques:**
1. Ler os números: um cost 2.5x maior sinaliza que você saiu do pocket original
2. Trocar messaging, funnel ou optimization event pra acessar novos pocket audiences
3. Usar webinar funnel pra converter a needs-convinced audience

**Signature Phrases:**
- "pocket audiences"
- "needs convinced audience"
- "the numbers speak to you"
- "this massive trillion dollar prediction machine"

---

### 16. Learning mode: 50 conversões/semana no adset level
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

Para sair da learning mode você idealmente pega 50 do que você está otimizando por semana, POR ADSET (julgado no adset level, não no campaign level). Com budget baixo você não gera dados suficientes por adset — por isso consolidar em um único adset com budget pequeno faz mais sentido que espalhar. Quando você falha em sair da learning mode e passam 7 dias, o algoritmo muda pra diferentes pocket audiences buscando dados — então você vê tipos diferentes de pessoas no funil (isso não é aleatório). Quando bate os 50, você trava naquele pocket audience — o que é bom se são qualified, ruim se são os errados. Jeremy suspeita que o threshold existe 'just so you spend more faster'. Exemplo: a $40/lead, 50/semana = $2.000/semana ≈ $300/dia por adset.

**Key Advisory Questions:**
- "Você está batendo 50 conversões/semana por adset?"
- "Os leads que passam pelo funil mudaram de perfil de repente? (sinal de learning mode não vencida)"

**Actionable Techniques:**
1. Com budget baixo, consolidar tudo em um único adset pra maximizar chance de 50/semana
2. Reinvestir lucro do ROAS pra acumular dados e sair da learning mode mais rápido
3. Lembrar que cada novo adset reinicia a learning mode do zero

**Signature Phrases:**
- "exit learning mode"
- "50 of whatever you're optimizing for per week per ad set"
- "it's judged on the adset level"
- "just so you spend more faster"

---

### 17. The Thunderdome (creative testing que expõe o scale ceiling de cada criativo)
**Core Framework:** Thunderdome
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

O Thunderdome é um setup de creative testing que força spend em cada adset individual usando ABO (adset budget optimization) em vez de CBO. Estrutura: um broad adset com UM ad dentro, com exclusão de 3-second video viewers desse ad; o próximo adset é duplicado com o ad número dois, excluindo quem viu 3 segundos dele, e assim por diante — 30 ads = 30 adsets com um ad cada. Isso força o spend quando você não confia na plataforma e acredita que cada criativo merece spend. Você corta os losers em 1-2 dias e deixa os winners absorverem o spend. O maior valor: expõe o scale ceiling de cada criativo (alguns escalam $10.000+/dia num único ad explorando o pocket em perpetuidade; outros têm teto de $100-$200/dia). A frequência de 1 (por causa da exclusão) é ok porque os outros criativos agem como retargeting; expõe quais ads convertem na primeira exposição.

**Key Advisory Questions:**
- "Você está frustrado porque um ad ganha sempre mas acredita que ambos são winners?"
- "Você já sabe o scale ceiling de cada criativo?"

**Actionable Techniques:**
1. Usar ABO e dividir o budget entre os ads a testar; cortar losers em 1-2 dias
2. Criar uma campanha secundária de remarketing com o mesmo setup mas SEM exclusão pra medir quem precisa de 2ª/3ª exposição
3. Não mover winners pra uma 'scaling campaign' — escalar onde já está ganhando (mais provável de continuar ganhando)

**Signature Phrases:**
- "the Thunderdome"
- "adset budget optimization instead of campaign budget optimization"
- "you get to see the ceiling of each ad's scale potential"
- "where it's winning is where it's most probable to continue winning"

---

### 18. Estrutura de cold campaign: broad + interest stack + lookalike stack (1-3 ads pegam todo o spend)
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

A estrutura ideal de uma cold campaign tem três adsets: um broad, um interest stack, e um lookalike audience stack (1% lookalikes de convertidos, qualified applicants, quem mostrou nas calls, quem comprou cada produto). Carrega-se de 5 a 30 unique ads, copiando os mesmos ads em cada adset — o variável aqui é a audiência, não os ads. Surpreendentemente, 1 a 3 desses ads pegam todo o spend, e provavelmente os mesmos ads nos três adsets. Alguns ads gastam literalmente centavos ou nada — e isso é a plataforma te salvando dinheiro via seus modelos preditivos (Tribe V2, front camera patent), não erro. Com budget baixo, consolidar tudo num único adset broad (age-based, US) com os mesmos 5-30 creatives.

**Key Advisory Questions:**
- "Quantos ads totais você colocou dentro do adset?"
- "Seu budget suporta 50 conversões/semana no número de adsets que você tem?"

**Actionable Techniques:**
1. Criar 1% lookalikes de qualified applicants, show-ups e buyers de cada produto
2. Manter os mesmos ads entre adsets pra que a variável seja a audiência
3. Se você já sabe qual messaging converte, usar menos ads; se está testando, carregar 5-30

**Signature Phrases:**
- "interest stack"
- "lookalike audience stack"
- "one to three of these ads get all the spend"
- "cold broad"

---

### 19. Por que alguns ads não recebem spend: Tribe V2 e o front camera patent (prediction machine)
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

Quando você carrega 5-30 ads e vários não recebem spend, é porque a plataforma os rodou por modelos preditivos e determinou que não escalariam bem — te salvando dinheiro. Jeremy cita o Tribe V2: o Meta colocou milhares de pessoas em máquinas de MRI usando o news feed normalmente e mapeou a atividade cerebral, criando um AI model que simula com 90+ percentile de acurácia o que alguém vai ouvir, ver, sentir emocionalmente (música, linguagem, visuais, emoção) e qual parte do cérebro dispara. Também menciona um front camera patent do Meta que rastreia eye movement e resposta emocional de cada pessoa pela câmera frontal do device. 'This trillion dollar company has essentially a way to simulate' a resposta — por isso confie que os ads sem spend não eram os que escalariam.

**Key Advisory Questions:**
- "Você confia que os ads sem spend simplesmente não eram os winners?"

**Actionable Techniques:**
1. Não se frustrar quando ads gastam centavos — a plataforma já modelou que não performariam
2. Se quer forçar spend num ad que você sabe que funciona, usar o Thunderdome

**Signature Phrases:**
- "Tribe V2"
- "front camera patent"
- "they saved you money"
- "this trillion dollar company has essentially a way to simulate"

---

### 20. A ilusão do ROAS a baixo spend e o trigger de reinvestimento (mentalidade drug dealer)
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

Um 10x ROAS gastando $3K/mês é uma ilusão — 'the true rorowaz is not revealed yet until you put some serious dollars behind it'. Jeremy usa a metáfora do drug dealer: com os primeiros $3.000 que o Meta te dá, a plataforma te faz 'take a hit' (10x rápido) pra você continuar gastando. A maioria não tem um trigger predefinido de quando oficialmente escalar, nem um reinvestment budget (número ou percentual do ROAS que estão dispostos a reinvestir). O sauna teve um mês de $200K, não reinvestiu, e voltou pro baseline de $130-140K — se tivesse reinvestido em ad spend, poderia ter perpetuado o crescimento e feito dele o novo floor. Também é crítico conhecer seu minimum tolerable ROAS pra não fazer reactive decisions em cima de um leading indicator (cost per application) em vez do ROAS real.

**Key Advisory Questions:**
- "Qual o mínimo ROAS que você tolera confortavelmente pra adquirir um cliente?"
- "Você tem um trigger predefinido e um reinvestment budget?"

**Actionable Techniques:**
1. Definir um trigger explícito de scaling e um reinvestment budget (% do ROAS)
2. Conhecer seu minimum tolerable ROAS e backar o max cost per result dele
3. Decidir com base no ROAS projetado, não só no cost per application (leading indicator)

**Signature Phrases:**
- "if you were a drug dealer and you sold crack... get people to take a hit"
- "it's kind of an illusion when you're in that specific spend range"
- "the minimum the minimum rorowaz that you can actually tolerate"
- "the speed in which you solve problems is the speed in which you grow"

---

### 21. Back-end selling systems: replicar aha moments in-person digitalmente pra abrir o mercado nacional
**Core Framework:** Back-End Selling Systems
**Source:** [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4)

Há cinco back-end selling systems: confirmation page best practices, setter pre-call best practices, AI manipulation mastery, e a Hammer Them strategy. O princípio central pra tráfego pago: quando você acha uma forma de alta alavancagem de gerar trust rápido (ex: o cliente que vem in-person na showroom e fecha $20-50K), replique-a digitalmente. Exemplo do Airbnb done-for-you: na confirmation page, 60 endereços com link pra Google Sheet com a matemática do deal e um video breakdown de cada — trust total sem precisar conhecer o cara. Para o sauna: filmar um tour da fábrica mostrando manufatura local, equipe, trucks, seguro. Com paid ads o objetivo é condensar os aha moments que levariam um sales cycle longo (orgânico) num período curto — quanto mais aha moments você manufatura rápido, mais rápido fecha.

**Key Advisory Questions:**
- "Quais momentos específicos in-person fazem a pessoa dizer 'vou fechar com esse cara'?"
- "Como replicar digitalmente o trust que a visita presencial gera?"

**Actionable Techniques:**
1. Identificar os aha moments específicos que geram venda in-person e filmá-los pra confirmation page + email sequence
2. Enviar assets destacando esses aha moments antes/durante o ciclo de comunicação
3. Turbinar quem só aplica e não agenda com o mesmo conteúdo via email

**Signature Phrases:**
- "back-end selling systems"
- "aha moments"
- "the more aha moments that you can manufacture in a short period of time, the faster you're probable to close"
- "confirmation page best practices"
- "Hammer Them strategy"

---

### 22. Financial Model e as Five Levers pra cruzar $1M/mês
**Core Framework:** Five Levers
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

Antes de construir qualquer coisa, monte a matemática: Monthly Calls = Ad Spend / Cost Per Call; Gross Revenue (one-call-close) = (Monthly Calls × Show Rate × Close Rate) × Cash Collected. Sempre 'overshoot the target' — se mira 40-50 calls/dia, modele 60+ bookings pra absorver show rate menor. Exemplo: $250.000 spend / $200 cost per call = 1.250 calls/mês / 20 working days = 62.5 calls/dia. Benchmarks: show rate 70%, close rate 15% (one-call) ou 38% (two-call), cash collected $7.500. Ambos modelos chegam a ~$972K-$984K/mês. Jeremy é enviesado a one-call-close: cada step adicional erode volume. Se está perto mas não bate a meta, há exatamente cinco levers: spend more, lower cost per call, raise show rate, raise close rate, collect more per sale.

**Key Advisory Questions:**
- "Qual seu cost per qualified call (benchmark $100-$250)?"
- "Quanto você cash collect por venda em média?"
- "One-call-close ou two-call-close?"

**Actionable Techniques:**
1. Modelar one-call E two-call scenarios com expenses (ad spend + ~$15K marketing + 20% commission)
2. Overshoot: modelar 60+ bookings/dia pra bater 40-50
3. Fatorar LTV, não só month-one cash collected

**Signature Phrases:**
- "overshoot the target"
- "the five levers"
- "every additional step erodes conversion"
- "Do the math first"

---

### 23. The Hammer Them strategy (retargeting de conteúdo + email sequence 72h antes da call)
**Core Framework:** Hammer Them
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

A Hammer Them é a coisa de maior impacto pra melhorar show rate, close rate, AOV e sales cycle — um content retargeting campaign + email sequence agressiva que atinge cada pessoa que agenda uma call com 15-20 pieces de conteúdo e 6 emails/dia por 72h antes da call, transformando salespeople em cashiers. O conteúdo cai em Four Quadrants: Questions, Second-Layer Questions, Objections, Expectations. Mín. 30-50 pieces, cada um <90s, vertical short-form. O retargeting tem audiência 'quem agendou call' com lookback de 72h e exclusão de 3-second view por vídeo (uma vez visto, nunca mais mostrado) — garante variedade. Frequency alvo 15-20 impressões em 72h. As 18 emails (6/dia) são EDUCATION, não reminder ('become the source of the leads research'). Feedback loop: se o time de vendas ainda nurtura coisas, filmar conteúdo que preenche o gap; checar também os direct response ads.

**Key Advisory Questions:**
- "Quais as top 5-10 perguntas dos leads antes de comprar (Quadrant 1)?"
- "Qual a lacuna de tempo entre booking e call (alvo 72h)?"

**Actionable Techniques:**
1. Mapear os Four Quadrants a partir de call recordings e feedback dos closers
2. Rodar retargeting com 3-second view exclusion por vídeo, frequency 15-20 em 72h
3. Construir sequência de 18 emails educacionais (6/dia), nunca 'hey, dont forget your call'
4. Comparar feedback do sales team vs. conteúdo rodando; filmar novo conteúdo pros gaps

**Signature Phrases:**
- "Hammer Them"
- "turns salespeople into cashiers"
- "the four quadrants of content"
- "become the source of the leads research"
- "6 emails per day for 72 hours"

---

### 24. Typeform + Calendly integration e o skip do opt-in page
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

A combinação Typeform (application) com Calendly integrado DENTRO do Typeform consistentemente produz o menor cost per qualified call (Jeremy não é afiliado, é teste repetido). Quando application e scheduler ficam em páginas separadas, você perde ~50% dos qualified applicants entre os steps — o que efetivamente dobra seu cost per call. CRMs (HubSpot, GoHighLevel) dão forms mais feios que convertem pior. Sobre o opt-in page: rode o 90-day revenue test (puxe tag report de quem opted-in mas não aplicou/agendou e veja quanto revenue veio) — quase sempre é negligenciável, e o opt-in infla o cost per call. A alternativa melhor é retargeting: sem opt-in, ~50% de quem atinge a página vira retargetable pra pocket opportunities ($100-$500/dia com hooks/VSLs/DSLs diferentes).

**Key Advisory Questions:**
- "Você tem opt-in page antes do call funnel?"
- "Quanto revenue veio de opt-in-only leads nos últimos 90 dias?"

**Actionable Techniques:**
1. Integrar Calendly dentro do Typeform pra eliminar o drop-off de 50% entre aplicar e agendar
2. Rodar o 90-day opt-in revenue test antes de remover a página
3. Explorar pocket opportunities: retarget quem hit o VSL page mas não aplicou com DSL (deck sales letter) quando o VSL play rate é baixo

**Signature Phrases:**
- "Typeform + Calendly"
- "50% drop-off = doubled cost per call"
- "Skip the opt-in page"
- "pocket opportunities"
- "DSL (deck sales letter)"
- "I dont want to be right, I just want to make you money"

---

### 25. Confirmation page best practices (Gmail unknown sender + 3 framing videos + loaded testimonials)
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

A confirmation page NÃO é um 'thanks for booking' — é onde acontece o framing, subindo o interest level do lead de curioso pra ready to buy antes da call (o interest level do salesperson é máximo, o do lead é baixo — os deals fecham lá em cima). No topo, um screenshot do Gmail 'unknown sender': o Google (2024+) mostra o calendar invite como 'unknown sender' quando não há interação prévia, e a pessoa precisa apertar 'I know this sender' pra aceitar — mate isso mostrando exatamente como o email aparece (desktop screenshot no desktop, mobile no mobile). Depois, TRÊS short framing videos em vez de um longo (consumo muito maior): Video 1 Nurturing (o que os closers cansam de explicar), Video 2 FAQ/Objection Handling, Video 3 Case Studies + Expectations. O resto da página: loaded testimonials — screenshots da plataforma original e vídeos, não quotes retypados com stock photos nem Trust Pilot.

**Key Advisory Questions:**
- "Quais os top 3 pontos que seus salespeople cansam de explicar nas calls (Video 1)?"
- "Você tem case studies e testimonials prontos?"

**Actionable Techniques:**
1. Colocar screenshot do 'unknown sender' Gmail no topo da confirmation page (versões desktop e mobile)
2. Substituir um framing video longo por três curtos
3. Encher o resto da página com testimonials em screenshot/vídeo verificáveis

**Signature Phrases:**
- "unknown sender"
- "I know this sender"
- "three short framing videos"
- "loaded testimonials"
- "the interest level gap"

---

### 26. Show Rate System: iPhone blue text + selfie video outreach
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

Show rate é uma joint statistic (marketing via Hammer Them; sales via comunicação direta). No lado de sales: iPhone blue text — todo mundo associa green text (Android/CRM) a bots e spam, então mensagens de iPhone (blue) sinalizam pessoa real e disparam response rates, especialmente com affluent buyers. Cada closer ganha um company iPhone (5-7 lines = umas centenas de dólares, negligenciável contra $200-300K/mês de spend). A single most effective show rate tactic é o selfie video outreach: o closer grava um selfie video no iPhone via iMessage pra cada booking referenciando a application data específica, com engagement bait ('shoot me a text back'). Funciona porque cria connection humana ('theres now a face to the name'), gera obrigação social de aparecer, e sinaliza legitimidade — o oposto de spam automatizado.

**Key Advisory Questions:**
- "Seus salespeople usam iPhones?"
- "Seus closers mandam alguma pre-call communication genuína (não template automatizado)?"

**Actionable Techniques:**
1. Dar company iPhones aos closers; evitar softwares que fingem blue text ('janky', 50/50)
2. Gravar selfie video de 10-30s referenciando a application data e pedindo resposta (engagement bait)
3. Monitorar via screen share em daily training em vez de rotear tudo pelo CRM

**Signature Phrases:**
- "iPhone blue text, not CRM green text"
- "selfie video outreach"
- "theres now a face to the name"
- "engagement bait"
- "nut up and get them an iPhone"

---

### 27. Estratégias suplementares de volume: Hydra instant form, low-ticket-to-high-ticket, DSLs
**Source:** [Generate 40 50 Calls Daily](https://jeremyhaynes.com/)

O call funnel é o caminho primário pra 40-50 calls/dia, mas há suplementos: DM strategies (muito eficazes com genuine setting team, não 'fat cat closers'); lead form / instant form strategies como a Hydra ad strategy (usa instant forms nativos da plataforma, ótima pra times com setters skilled); low-ticket to high-ticket (vender front-end barato e fazer upsell pro high-ticket via calls, gerando call volume de audiência pré-vendida e mais quente); pocket opportunities (retarget contextual de quem hit o VSL page mas não aplicou); e DSLs (Deck Sales Letters) — quando o VSL play rate é baixo (demografias blue-collar não apertam play), converte-se o conteúdo do VSL num deck/presentation embutido na página, entregando via slides scrolláveis em vez de vídeo.

**Key Advisory Questions:**
- "Seu time fecha qualquer inbound lead ou só quer pre-scheduled calls (fat cat closers)?"
- "Seu VSL play rate é baixo o suficiente pra justificar um DSL?"

**Actionable Techniques:**
1. Usar Hydra instant form strategy quando você tem setters skilled convertendo inbound interest
2. Layerar low-ticket-to-high-ticket pra aquecer a audiência antes das calls
3. Trocar VSL por DSL quando o play rate é baixo (mesmo conteúdo, formato scrollável)

**Signature Phrases:**
- "Hydra ad strategy"
- "low-ticket to high-ticket"
- "DSLs (Deck Sales Letters)"
- "fat cat closers"
- "pocket opportunities"

---

### 28. The Forester Strategy (content ads que manufaturam warm audiences a centavos por view)
**Core Framework:** Forester
**Source:** [Content Ads Cold Traffic](https://jeremyhaynes.com/)

A Forester é uma content-first ad strategy que manufatura warm audiences de cold traffic em escala — sem consumo sequencial nem view thresholds além de 3 segundos. Nomeada por foresters que limpam terra e plantam árvores num ciclo renovável: você 'clears the forest' inundando cold audiences com conteúdo, tornando-os retargetable por ~1-2 pennies per view, e planta direct response ao lado de strategic content. O mecanismo explora como plataformas precificam impressions: warm audiences custam menos que cold. Ao fazer alguém assistir só 3 segundos de qualquer piece você 'manufatura' warm status; targeting DR nessa audiência derruba CPMs (Jeremy documentou de $200-300 pra double digits) e melhora show rate, close rate, sales cycle e AOV. O 3-second exclusion cria o swarm effect — a pessoa vê conteúdo NOVO seu no feed sempre, nunca o mesmo, construindo familiarity bias.

**Key Advisory Questions:**
- "Quantos content pieces você consegue carregar (mín. 10, ideal 20-50+)?"
- "Qual seu sales cycle (determina a retention window)?"

**Actionable Techniques:**
1. Content Cycle Bin 1 (pure views): 1 campanha, 1 adset por content piece, objective Video Views, targeting ice-cold, 3-second exclusion por adset
2. Manter mín. 1 content piece por 25.000 pessoas na audiência (500K = mín. 20 pieces)
3. Master retargeting audience: 'watched 3 seconds of ANY video in Cycle Bin 1'
4. Retention window por sales cycle: 30/60/90 dias, nunca >180

**Signature Phrases:**
- "the Forester"
- "clear the forest"
- "swarm effect"
- "manufacture warm audiences at scale"
- "1-2 pennies per view"
- "3-second exclusions are non-negotiable"

---

### 29. Content Cycle Bins, Forester vs Venus Fly Trap e blended ROAS attribution
**Core Framework:** Venus Fly Trap
**Source:** [Content Ads Cold Traffic](https://jeremyhaynes.com/)

A Forester usa dois content cycle bins: Cycle Bin 1 (pure views, cold targeting, só precisa ser watchable 3s com hooks fortes) e Cycle Bin 2 (strategic content — testimonials, case studies, expertise demos — rodando ao lado do direct response, SEM CTAs, é 'your silent sales team'). Cycle Bin 1 e Cycle Bin 2+DR lançam ao mesmo tempo. Contrasta com o Venus Fly Trap: VFT é um sequential 3-video funnel com 25% view thresholds progressivos (drop-off intencional de 75-90% por step) pra educação profunda antes do pitch, enquanto a Forester é não-sequencial, dezenas/centenas de pieces, friction mínima (só 3s). Podem coexistir pra segmentos/offers diferentes. Attribution é inerentemente difícil: não dá pra isolar o ROI dos cycle bins — blende content spend + DR spend e avalie blended ROAS; depois split test Forester vs. DR-only (ignore os primeiros 5-7 dias de ramp-up).

**Key Advisory Questions:**
- "Seu sales team precisa de leads profundamente educados (VFT) ou só familiarizados (Forester)?"
- "Você tem content volume suficiente ou deve começar com Venus Fly Trap?"

**Actionable Techniques:**
1. Cycle Bin 2 sem CTAs — deixar o conteúdo construir trust e o DR fechar
2. Gerenciar auction overlap: aceitar (<$2K/dia) ou consolidar CB2+DR sob CBO (>$2K/dia)
3. Plataforma: Meta 3s / TikTok 6s / LinkedIn 25% view threshold
4. Split test mín. 2-4 semanas, ignorando os primeiros 5-7 dias

**Signature Phrases:**
- "Content Cycle Bin"
- "Venus Fly Trap"
- "your silent sales team working alongside your pitch"
- "Attribution is blended, not isolated"
- "No CTAs in cycle bins"

---

### 30. A morte do VSL como entry point: o modelo lead-form-first e o VSL como sales aid (5-9% play rate)
**Source:** [If I Wanted To Master Sales, I'd Watch This Video (FULL 4 HOUR COURSE)](https://www.youtube.com/watch?v=kbHDauEfpjk)

Jeremy relata uma estatística fixa: 2.000 pessoas/dia atingiam a página de um cliente e menos de 5% assistiam o vídeo — no máximo 9% entre clientes rodando o mesmo funnel, e 'assistir' significa só apertar play. Isso não mata os vídeos, muda como usá-los. O entry point deixou de ser o vídeo — consumer behavior mostra que as pessoas preferem preencher um form expressando interesse e respondendo perguntas, esperando ser contatadas. O sales video vira sales aid num ponto mais baixo do processo. Táticas complementares: turnar as perguntas mais comuns em vídeos curtos (1-3 min) e mandá-los como resposta sem forçar (dê a resposta em texto E plugue o vídeo como opção mais detalhada). Feedback do sales team sobre perguntas frequentes deve voltar pro marketer pra decidir que vídeos filmar.

**Key Advisory Questions:**
- "Qual seu VSL play rate real (só quem apertou play)?"
- "Quais perguntas você mais recebe que dariam bons vídeos curtos?"

**Actionable Techniques:**
1. Mover VSLs/mini-webinars pra baixo no processo como sales aids em vez de entry point
2. Criar vários vídeos curtos das perguntas mais comuns e enviá-los após estabelecer contato
3. Dar a resposta em texto E plugar o vídeo como opção — não forçar o vídeo

**Signature Phrases:**
- "5 to 9% of people Press Play"
- "sales Aid"
- "they're no longer the entry point into the funnel"
- "people are very willing to fill out forms"

---

### 31. Speed-to-lead e text-first: o truque 'maybe Jeremy' e reduzir o ratio de nos
**Source:** [If I Wanted To Master Sales, I'd Watch This Video (FULL 4 HOUR COURSE)](https://www.youtube.com/watch?v=kbHDauEfpjk)

Consumidores hoje têm 'silenced unknown callers' ligado e do-not-disturb — ninguém liga de volta pra números não salvos. Por isso a estratégia de tráfego pago exige speed-to-lead com bias pra texto: assim que um form (lead form) chega, mande uma mensagem com seu nome primeiro ('hey it's Jeremy') — no iPhone isso pode fazer a ligação seguinte aparecer como 'maybe Jeremy', aumentando a chance de atender. Ligue pelo menos duas vezes (com DND, a primeira vai pra voicemail, a segunda toca). Texte uma pergunta open-ended que reduz o ratio de nos: em vez de 'do you have 5 minutes?' (50/50), ofereça três opções (agora / mais tarde / manda a pergunta por texto), reduzindo o 'no' pra 25%. Estatística validada: contatar dentro de 5 minutos aumenta em ~50% a probabilidade de fechar/comunicar.

**Key Advisory Questions:**
- "Você contata leads inbound dentro de 5 minutos?"
- "Suas mensagens reduzem o ratio de nos ou são 50/50?"

**Actionable Techniques:**
1. Textar com o nome primeiro pra ativar o 'maybe [Name]' no iPhone antes de ligar
2. Ligar duas vezes pra furar o do-not-disturb
3. Oferecer três opções open-ended pra reduzir o 'no' de 50% pra 25%
4. Contatar dentro de 5 minutos sempre que possível

**Signature Phrases:**
- "silenced unknown callers"
- "maybe Jeremy"
- "reducing my nos"
- "50% chance it goes up by a full 50% probability"
- "bias towards text first communication"

---

### 32. Fat cat closers e o cleaner role (não deixar leads pagos morrerem)
**Core Framework:** The Cleaner
**Source:** [If I Wanted To Master Sales, I'd Watch This Video (FULL 4 HOUR COURSE)](https://www.youtube.com/watch?v=kbHDauEfpjk)

O 'fat cat closer' é o rep entitled que se recusa a fazer qualquer coisa além de pegar layup deals agendados direto no calendário — perdeu contato com hard sales skills. Isso é caro porque leads pagos (lead forms) exigem trabalho. A matemática mostra que closers ficam maxed out: em ~3-4 semanas é matematicamente impossível seguir com scheduled calls + daily lead flow + follow-up de leads antigos ao mesmo tempo. Solução: o cleaner role — alguém que reestabelece comunicação com os leads que não estão mais sendo followed up (money left on the table), tipicamente um closing role. Isso protege o ROI do ad spend: cada lead que você pagou pra gerar e não é trabalhado é dinheiro jogado fora.

**Key Advisory Questions:**
- "Seus closers estão maxed out nas três tarefas (scheduled + daily + follow-up)?"
- "Quantos leads pagos morrem sem follow-up por semana?"

**Actionable Techniques:**
1. Contratar um cleaner pra trabalhar os leads antigos que os closers principais não conseguem mais seguir
2. Promover o cleaner a full-time setter ou closer conforme fica bom e contratar novo cleaner
3. Multiplicar o volume semanal de leads pelo número de salespeople pra dimensionar o backlog

**Signature Phrases:**
- "fat cat closer"
- "the cleaner"
- "money there left on the table"
- "one of the most unutilized roles inside of a sales organization"

---

### 33. Hammer Them (estratégia de conteúdo suplementar)
**Core Framework:** Hammer Them
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

É a top ad strategy de Jeremy: um supplement campaign de 30 a 50 pieces of content que rodam DEPOIS que o lead agenda a call (ou opta no webinar/preenche form), para exploit the gap entre o booking e a call. O objetivo é gerar um minimum frequency of 15 to 20 individual impressions de peças diferentes antes da call, condensando o consumo orgânico de dias/semanas/meses numa janela de 2 to 3 days. Tecnicamente: cada vídeo (reels, 90s ou menos) fica em seu próprio ad set, roda como engagement campaign otimizada para through plays, e recebe uma 3 second exclusion para que, após 3s de view, a pessoa nunca mais veja aquele vídeo e seja rotacionada aos outros. Custa tipicamente só ~$100/dia num call funnel (mais em webinar). Aumenta show rate, close rate, trust e activation, e 'turns our salespeople into cashiers'. Se tiver menos de 30-50 peças, 'no you're not doing the Hammer Them'.

**Key Advisory Questions:**
- "Quantas peças de conteúdo você realmente tem rodando? (menos de 30 não é Hammer Them)"
- "Qual a frequência de impressões que o lead recebe entre o booking e a call?"

**Actionable Techniques:**
1. Criar 30-50 peças de conteúdo (mínimo, testado — menos não funciona)
2. Um único vídeo por ad set, com 3-second exclusion audience por ad set
3. Rodar engagement campaign otimizada para through plays, reels de 90s ou menos
4. Mirar frequency de 15-20 impressões por lead na janela de 48-72h antes da call
5. Emparelhar com educational emails na mesma janela

**Signature Phrases:**
- "We are going to Hammer Them with ideally upwards of 30 to 50 pieces of content"
- "turn our salespeople into cashiers"
- "We are trying to replicate the organic sales process via paid advertising"
- "No you're not doing the Hammer Them. That's not the Hammer Them strategy"

---

### 34. Os três elementos-core de toda campanha de ads
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

Toda campanha que Jeremy monta parte de escolher três coisas: (1) a initial direct response advertising strategy, (2) o conversion mechanism (o funil em si), e (3) os supplement campaigns — que são seus 'content marketing propaganda machine campaigns' como o Hammer Them. O supplement campaign existe para aumentar as conversions do conversion mechanism e o ROAS da estratégia. Muita gente que migra de organic para paid falha porque só 'roll over the conversion mechanism' (o call funnel) e esquece de rolar 'the major piece that actually does the selling which is the content'.

**Key Advisory Questions:**
- "Você levou pro paid só o funil, ou também o conteúdo que faz a venda?"

**Actionable Techniques:**
1. Escolher primeiro o direct response strategy, depois o conversion mechanism, depois o supplement campaign
2. Nunca migrar de orgânico para pago levando só o funil — levar também o conteúdo que vende

**Signature Phrases:**
- "content marketing propaganda machine campaigns"
- "They only roll over the conversion mechanism like the call funnel. They fail to roll over the major piece that actually does the selling which is the content"

---

### 35. Escolha do direct response funnel: call funnels, webinars e Hydra
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

Os 'big three' funis que Jeremy escolhe, nessa ordem de preferência: (1) Call funnels — favoritos, pareados com VSL e/ou mini webinar (Mini Webinar 1.0 genérico, 2.0 para make money offers de 5-15 min). Default quando o cliente já tem um sales team acostumado a calls. (2) Webinars — feitos monthly (prefere grande a semanal), test campaign gasta entre ~$30,000 e ~$80,000; só usa se o dono tem boas talking head skills. (3) Hydra (instant form). Facebook e Instagram são sempre o start: 'highest hit rate out of any specific ad channel' e 'highest stick rate when you throw something against the wall'; depois expande para YouTube e TikTok.

**Key Advisory Questions:**
- "O dono tem talking head skills para webinar?"
- "O sales team é composto de hungry closers ou complacent closers?"

**Actionable Techniques:**
1. Começar por call funnel se o time de vendas já lida com calls
2. Só rodar webinar se o dono tem talking head skills e já assistiu/testou webinars
3. Sempre começar o teste em Facebook/Instagram antes de YouTube/TikTok
4. Reservar $30-80k para test campaign de webinar mensal

**Signature Phrases:**
- "highest stick rate when you throw something against the wall and see if it's actually going to land"
- "Not every business owner is skilled at webinar presentations"

---

### 36. A Hydra (instant form + pixel conditioning)
**Core Framework:** Hydra
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

Instant form campaign que usa conditional logic no lead form para (a) só deixar passar people qualified e (b) fazer pixel conditioning — só reportar qualified people para o results column do pixel, para o algoritmo ir atrás desse tipo de pessoa. Dá ~5 to 1 em volume de leads vs call funnel para o mesmo spend (ex: $100 = 1 qualified call a $100, ou 5 leads a $20 CPL). Consegue accredited investor lead ($100k+ para investir) por $20-30. O downside: é 'very sales team dependent' — exige closers hungry que fazem follow-up (contact rate de 15-25% até 70% dependendo de speed to lead). Rota o lead pós-form para uma VSL/mini webinar page com scheduler; 30-60% agendam.

**Key Advisory Questions:**
- "Seu sales team persegue leads ou só espera calls agendadas?"
- "Você está deixando unqualified people baterem no pixel e enviesarem o targeting?"

**Actionable Techniques:**
1. Usar conditional logic no form para deixar só qualified reportarem ao pixel (pixel conditioning)
2. Ter closers hungry que fazem follow-up ativo, não closers que só esperam calls agendadas
3. Rotear pós-form para VSL page com scheduler
4. Perseguir speed to lead para elevar contact rate

**Signature Phrases:**
- "I get about a 5 to 1 difference in lead volume"
- "Whenever you allow unqualified people to come back and hit the pixel you got a problem"
- "its very sales team dependent"

---

### 37. Pixel conditioning via financial qualifier
**Source:** [Helping This $1.3M/Mo Marketing Agency Owner Scale In 79 Mins](https://www.youtube.com/watch?v=OOc6FcMD_cA)

O que você manda de volta pro results column do pixel controla quem o algoritmo persegue. Jeremy conta o caso do Fazio/Daniel: exportou quem fechou e todas as applications, rodou no Claude para achar padrões, e cruzou com dados do CRM sobre quem apareceu. Descoberta: as pessoas mentem no financial qualifier muito mais do que se imagina, e havia muita receita vindo de gente que respondeu o qualifier 'errado'. Quem descobre o verdadeiro qualifier (ex: quem erra uma conta simples de profit por deal 'never buys') muda o que envia pro pixel E abre mais receita no selling system, subindo o ROAS sem mexer no preço.

**Key Advisory Questions:**
- "Qual resposta na sua application realmente correlaciona com quem compra?"
- "As pessoas estão mentindo no seu financial qualifier?"

**Actionable Techniques:**
1. Exportar closes + applications e rodar em Claude/AI buscando padrões de resposta que fecham
2. Cruzar respostas da application com dados de show/close do CRM
3. Achar o real qualifier (ex: pergunta de math de profit) e otimizar pixel e vendas em torno dele
4. Ainda discar nos que respondem 'errado' e vender algo alternativo

**Signature Phrases:**
- "anybody who answers that question wrong never buys"
- "it changes what he would choose to send back to the algorithm for pixel conditioning"

---

### 38. Os quatro quadrantes de conteúdo
**Core Framework:** Four Content Quadrants
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

As 30-50 peças do Hammer Them se dividem em quatro quadrantes que cobrem 'o que as pessoas precisam saber para se importar' e chegar warm ao vendedor: (1) Questions — dúvidas gerais sobre o produto; (2) Second layer questions — a pergunta que surge DEPOIS que a primeira é respondida (ex: bagels de NY 'é a água' → 'o que a água tem de diferente?'; só a segunda satisfaz); (3) Objections — preço, tempo, timing na vida/ano; (4) Expectations — o que é exigido do comprador para efetivamente ter sucesso com o produto. Para gerar os quadrantes, fala-se com o sales team; a Megalodon está construindo uma AI tool que gera os quadrantes a partir do Hammer Them SOP.

**Key Advisory Questions:**
- "Qual é a second layer question que vem depois da resposta óbvia?"
- "Quais expectations o comprador precisa cumprir para ter sucesso?"

**Actionable Techniques:**
1. Mapear as peças em 4 quadrantes: questions, second layer questions, objections, expectations
2. Sempre responder a second layer question, não só a pergunta superficial
3. Entrevistar o sales team para levantar as objections e questions reais

**Signature Phrases:**
- "questions that people have, the second layer questions, objections, and expectations"
- "Well that doesn't satisfy your curiosity... It creates a second layer question"

---

### 39. Thunderdome (um ad por ad set + 3s exclusion para creative testing)
**Core Framework:** Thunderdome
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Direct response ad strategy criada após o Andromeda / algo update do Meta em July 2025, quando com 5 ads num ad set '3 out of 5 might not get literally a dollar spent'. Solução: um único ad por ad set (50 ads = 50 ad sets), cada um com 3-second exclusion audience no nível do ad set. Assim cada creative recebe spend, os melhores creatives 'surface to the top' (os prováveis de converter no first go-around), corta custo dramaticamente. Você vê 'turds that shouldn't have had spend' (bloat inicial no cost per result, some depois do cutoff) mas isso te leva a trust the platform. Principal upside: você vê os winners at their scale ceilings — um minority hook escala de $50 para $200/dia, um majority hook chega a dezenas de milhares/dia; escala o winner ali mesmo, desliga os losers.

**Key Advisory Questions:**
- "Cada creative está recebendo spend suficiente para ser avaliado?"
- "Qual é o scale ceiling de cada winner antes de 'spin the wheels'?"

**Actionable Techniques:**
1. Um único ad por ad set (ex: 50 ads = 50 ad sets)
2. 3-second exclusion audience no nível do ad set para não estourar frequency
3. Medir cost per result a partir do cutoff (depois de desligar os losers)
4. Escalar os winners dentro da própria campanha, sem mover para outra campaign
5. Identificar minority hooks vs majority hooks pelo scale ceiling

**Signature Phrases:**
- "the creatives that surface to the top... are the best most dialed in creatives"
- "You'll get a lot of turds that shouldn't have had spend on it"
- "minority hook... majority hook"

---

### 40. Replicate the organic sales process via paid advertising
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Frase-mantra de Jeremy. No orgânico o lead consome conteúdo por 3-4 meses e chega 'AMX ready' à call — mas não é a duração que importa, são os aha moments / epiphany moments específicos daquele consumo. No paid, o cold lead precisa de 'epiphany after epiphany after epiphany' numa janela de só 3-4 dias (72h). A tarefa é ter self-awareness de quais são as epiphanies-chave e manufaturá-las em timeline curtíssima em CADA comunicação: confirmation page, emails, followup dos setters, sequência Hammer Them, o que se fala de você online. Analogia da erva: no orgânico as pessoas podem 'smoke apples all day' (baixa extração), no paid cada comunicação precisa ser um 'dab' (99% de extração). Também: bullwhip effect — a mesma energia dos 3-4 meses concentrada em 3-4 dias.

**Key Advisory Questions:**
- "Quantos aha moments levam alguém a chegar AMX ready no orgânico?"
- "Quantos e quão rápido consigo gerar essas epiphanies no paid?"

**Actionable Techniques:**
1. Assistir sales recordings para achar os aha moments que já aconteceram
2. Usar social analytics (shares, watch rate, comentários do ICP) para detectar epiphanies
3. Fazer de cada comunicação (confirmation page, email, setter, retargeting) um aha moment
4. Reduzir a janela orgânica de 3-4 meses para 3-4 dias (72h) no paid

**Signature Phrases:**
- "replicate the organic sales process via paid advertising"
- "every single thing... it better be a fucking epiphany or an aha moment"
- "you're trying to create the equivalent of a dab or like a vape in the paid advertising process"
- "it's called a bullwhip effect"

---

### 41. Interest spectrum
**Core Framework:** Interest Spectrum
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Leads entram em níveis variados de interesse: curious → generally interested → highly interested → convicted/sold. 'Deals get done above a convicted level of interest.' O erro é achar que quem agendou já está sold — 'that's the mind of the person who doesn't understand how human beings actually work'. VSL, timer no opt-in e afins NÃO elevam o interesse de um cold lead; o que eleva são os aha/epiphany moments DEPOIS da ação (call booked, opt-in, form). Duas tarefas: (1) atrair the right people via messaging correto; (2) 'nurture interest after action'. Um cold lead com o messaging certo pode ser nutrido até o convicted level; a pessoa errada não fecha em nenhum nível de interesse.

**Key Advisory Questions:**
- "A pessoa certa está entrando, ou o messaging está atraindo a errada?"
- "Você está nutrindo o interesse depois da ação ou assumindo que já está sold?"

**Actionable Techniques:**
1. Focar messaging em atrair o right person, não em forçar consumo no front end
2. Nutrir o interesse pós-ação (pós-call booked, pós-opt-in, pós-low-ticket)
3. Não confiar em timer de VSL para elevar interesse de cold traffic

**Signature Phrases:**
- "deals get done above a convicted level of interest"
- "your job is to nurture interest after action"
- "The attempt for forced consumption on the front end is the mistake"

---

### 42. Backend selling systems (os cinco)
**Core Framework:** Backend Selling Systems
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Cinco sistemas que rodam entre o booking e a call para nutrir interesse, porque 'in most instances people don't know what their niche's preferences are' — por isso são cinco: (1) confirmation page best practices (breakout videos); (2) value dense email sequences; (3) setters (fazem o papel de educação); (4) sales assets / trust assets (usados como sinônimo — ex: o cara de Airbnb com 60+ deals em fila, cada um com address, pro-forma em Google Sheet e video breakdown, sobe o show rate para 75%+); (5) Hammer Them retargeting. Cada niche consome de forma diferente: blue collar 'hate' confirmation page videos (1 play a cada 12 calls) mas 'read the fuck out of the value dense email'; outros nichos veem 50% play rate com 80% engagement.

**Key Advisory Questions:**
- "Qual é o consumption mechanism preferido do seu nicho (vídeo, email, conversa)?"
- "O backend está carregado de value ou só de reminder-based emails?"

**Actionable Techniques:**
1. Carregar o backend (entre call time e booking) com value dense content, não só reminders
2. Construir sales/trust assets: lista de deals com pro-forma + video breakdown line by line
3. Descobrir o consumption mechanism preferido do nicho antes de apostar em um só
4. Usar setters no papel de educação quando o nicho prefere conversas

**Signature Phrases:**
- "backend selling systems. There's five of these all together"
- "sales assets or trust assets"
- "that's why we do five to be clear is because in most instances people don't know what their niche's preferences are"

---

### 43. Value dense email sequences e diagnóstico por open rate
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Dá para mandar até 6 emails/dia e as pessoas 'consume the fuck out of them' SE forem value dense (Jeremy withholds 80-90% do que sabe, revela só 10-20%). Começar com 2-3/dia. Benchmark: 40-60%+ open rate e ~100% deliverability. Diagnóstico-chave: se o open rate cai email-a-email, o email ANTERIOR foi ruim ('the previous email was something that they don't actually view as valuable'). Se sobe/mantém, você deu 'a taste, Walter White style'. Overcomunicar com emails ruins prejudica show/close rate. Blue collar é o nicho exemplo que devora value dense emails (60%+ open) apesar de não assistir vídeos.

**Key Advisory Questions:**
- "Seu open rate se sustenta ou cai a cada email da sequência?"
- "O que você acha valioso é o mesmo que o cliente acha valioso?"

**Actionable Techniques:**
1. Começar com 2-3 emails/dia, escalar até o peak sem prejudicar show rate
2. Perseguir 40-60%+ open rate e ~100% deliverability
3. Ler a curva de open rate: queda email-a-email = email anterior foi ruim
4. Reescrever/deletar sequências com open rate declinante

**Signature Phrases:**
- "you can send up to six emails a day and people will consume the fuck out of them if they are actual value dense email sequences"
- "If you see a declining email open rate, it's not good"
- "What you think is valuable is different than what people think is valuable"

---

### 44. Ads como cassino / gambling budget
**Source:** [1 Business Coach vs 10 Business Owners](https://www.youtube.com/watch?v=2s2UmuNjzag)

Frame para rodar paid ads: você entra no 'casino' do Zuckerberg e dos 'Google boys' (eles são god tier em transformar dinheiro em mais dinheiro). Regra 1: nunca se overleverage — entre com um gambling budget que você está feliz de vaporizar. Diferença do cassino real: Meta/Google te dão os dados de 'here's where you fucked up' para melhorar na próxima. Newbie gains: quando você gasta o primeiro dólar, a plataforma 'code the casino' para te dar a maior probabilidade de retorno — é a forma deles de 'activate' o cliente e mantê-lo pagando. Logo, contrário à crença comum, iniciante tem alta probabilidade de algum retorno inicial. Também: 'iterate' antes de gastar todo o budget — poucos milhares já mostram os improvement cycles.

**Key Advisory Questions:**
- "Qual valor você aceita vaporizar sem prejuízo financeiro?"
- "Você está reagindo aos dados que a plataforma te dá sobre onde errou?"

**Actionable Techniques:**
1. Definir um gambling budget que você aceita vaporizar sem impacto financeiro
2. Nunca overleverage ('rule number one')
3. Usar os dados que a plataforma fornece para corrigir na próxima 'entrada no cassino'
4. Iterar após poucos milhares, não esperar gastar todo o budget

**Signature Phrases:**
- "you are literally walking into the casino"
- "there's no crying in the casino. You just have fun and you acquire data"
- "when you first launch... you have your highest probability to succeed"
- "newbie gains"

---

### 45. Bottleneck analysis do funil
**Core Framework:** Bottleneck Analysis
**Source:** [1 Business Coach vs 10 Business Owners](https://www.youtube.com/watch?v=2s2UmuNjzag)

'You got a solid pipe and all of a sudden one of these steps contracts' — não importa quanta água você empurre, a contração limita o flow; ali você concentra toda a atenção e isola. Para call funnel (sem opt-in, só application + scheduler) os benchmarks: CPMs ~$30 a $70 (dependendo do nicho), link click-through rate 2%+, click-to-page vs qualified call booked em 3-5%, depois show rate, close rate e AOV. Serve para separar se o problema é ad (CPM/CTR/conversão da página) ou sales team. Complementa com financial model: pluga as stats declaradas e vê se o ROAS 'should be' bate com o real (caso Kadisha — stats diziam 8x, real era 2x, revelando que show rate ou close rate estavam sendo inflados/mentidos).

**Key Advisory Questions:**
- "Onde exatamente o funil contrai?"
- "O ROAS que suas stats implicam bate com o ROAS real?"

**Actionable Techniques:**
1. Mapear cada step do funil e achar onde contrai
2. Comparar contra benchmarks: CPM $30-70, link CTR 2%+, page-to-call 3-5%
3. Plugar stats num financial model para validar se o ROAS bate
4. Isolar a contração e concentrar toda atenção nela

**Signature Phrases:**
- "You got a solid pipe and all of a sudden one of these steps contracts"
- "the bottleneck analysis will reveal what you need to laser concentrate attention into to fix"

---

### 46. Otimizar por cash collected, não revenue sold (janela de 30 dias / billing cycle)
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

'Always operate off actual cash collected, not off potential revenue or contracted revenue.' Escalar ads com base em revenue contratado que ainda não entrou (ex: total contract value do Hyros) é 'making money decisions off of money that's not there'. O cash collected real determina se você está vendendo pro público certo/errado, se precisa mexer no offer/AOV, e quanto pode ciclar pro próximo mês e ainda lucrar. 'Ideally you're always optimizing around the first 30 days. Optimize around the credit card billing cycle.' Jeremy usa 'rorowaz' (ROAS) mas insiste em separar do ROI/net real — muita gente só sabe o ROAS blended e não o cash-collected ROI.

**Key Advisory Questions:**
- "Você sabe seu cash-collected ROI, ou só o ROAS blended?"
- "Está escalando com base em dinheiro que ainda não entrou?"

**Actionable Techniques:**
1. Operar decisões de scale sobre cash collected, nunca revenue contratado
2. Otimizar em torno dos primeiros 30 dias / credit card billing cycle
3. Separar ROAS de cash-collected ROI real (net)
4. Não blendar orgânico e pago no reporting — analisar o paid isolado

**Signature Phrases:**
- "always operate off actual cash collected, not off potential revenue or contracted revenue"
- "Making money decisions off of money that's not there"
- "ideally you're always optimizing around the first 30 days"

---

### 47. Scale plan (buffer de capacidade e hiring antecipado)
**Core Framework:** Scale Plan
**Source:** [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8)

Google sheet simples: coluna de spend/dia, cost per call, total calls/dia produzidas, capacity de calls agendáveis/dia, e o delta entre as duas. Regra: operar sempre com ~20% de buffer para a true capacity. Definir cadência de scale (10/20/30% a cada X dias). Como escalar tem dois passos — 'fill the closer calendars, hire more closers' (como pedalar uma bicicleta) — e o hiring cycle leva 2 a 6 semanas (Steve: 5 semanas), você precisa começar a contratar HOJE se sabe que estará em capacity daqui a 5 semanas. Sem isso, o crescimento vira 'stairs' (platôs quando bate o teto de capacidade antes do closer entrar), em vez de 'perpetual up and to the right'. Você deixa de ser reactive e passa a antecipar quando fazer o quê.

**Key Advisory Questions:**
- "Quanto tempo leva do 'decido contratar' até o closer estar live nas calls?"
- "Você está a 20% do seu teto de capacidade ou já colado nele?"

**Actionable Techniques:**
1. Montar sheet: spend/dia → cost per call → calls/dia → capacity → delta
2. Manter ~20% de buffer para a true capacity
3. Definir cadência de scale (ex: 20% a cada 3 dias)
4. Iniciar hiring antes de bater o teto (contar o hiring cycle de 2-6 semanas)

**Signature Phrases:**
- "you always operate with about a 20% buffer to your true capacity"
- "fill the closer calendars, hire more closers"
- "your growth ends up looking like stairs instead"

---

### 48. Learning phase, 50 events/semana por ad set e trip wire para alimentar o pixel
**Source:** [Watch Me LIVE Scale This $2M/Mo Business Owner In 85 Mins](https://www.youtube.com/watch?v=ipMCyWJMpNk)

Para sair do learning mode você precisa de ~50 events per week por ad set reportados no results column (ex: 10 ad sets = 500 events/semana). Meta passou a colocar 'substantial weight' em sair do learning phase por volta de Jan-Mar 2025 — antes disso 'learning mode didn't mean shit'. Consequência: muita gente que otimizava por purchase e reportava a pessoa mais qualificada teve que subir no funil para gerar volume suficiente. Solução do Greg: como não batia 50 purchases/semana (CPL de $60), trocou para otimizar por um trip wire de $47 e mandar isso pro pixel. Campanhas perpétuas (que não desligam) permitem ficar no 'audience pocket' após sair do learning; campanhas que start/stop por webinar maximizam show rate mas arriscam re-learning (e aí o messaging controla o targeting até os dados históricos virarem viés).

**Key Advisory Questions:**
- "Cada ad set bate ~50 events por semana?"
- "Você tem purchase volume suficiente, ou precisa otimizar mais acima no funil?"

**Actionable Techniques:**
1. Garantir ~50 events/semana por ad set para sair do learning phase
2. Se falta volume de purchase, otimizar por evento mais acima no funil (trip wire $47)
3. Avaliar perpetual campaign vs start/stop conforme o trade-off show rate x learning
4. Lembrar que sem dados históricos, o messaging é quem controla o targeting

**Signature Phrases:**
- "generally it's about 50 events per week... per ad set"
- "learning mode doesn't mean shit... as recent as of last year"
- "your messaging before the campaign's historical data becomes a bias is what controls your targeting"

---

### 49. Market sophistication e messaging fatigue
**Core Framework:** Market Sophistication (Breakthrough Advertising)
**Source:** [Watch Me LIVE Scale This $2M/Mo Business Owner In 85 Mins](https://www.youtube.com/watch?v=ipMCyWJMpNk)

Baseado em Breakthrough Advertising (cap. 3/4). Quatro estágios: (1) mercado novo — basta make the claim ('aprenda Airbnb'); (2) chegam concorrentes — vence quem outspend everybody else; (3) não dá mais para só reivindicar — você precisa market the mechanism (como você entrega o resultado); (4) articular o process to producing the outcome. Quando o messaging fica preso além da janela em que era o mais valioso, ocorre messaging fatigue — 'whatever I'm saying is no longer what my people... want to hear in order to convert'. Diagnóstico de contração de close rate distingue três culpados na ordem do mais fácil ao mais difícil de corrigir: ad fatigue, messaging fatigue e funnel fatigue. Emergency ads: no caso da cliente de comprar negócios, o cost per call saltou de ~$100 para $400-800 com o rhetoric de recessão; ela gravou ads explicando por que recessão é o melhor momento e o CPC voltou a $70-90. Também: atualizar messaging conforme bull/bear market (crypto: 'bear bible') e política/rhetoric local (Airbnb).

**Key Advisory Questions:**
- "Seu messaging é o mesmo de anos atrás enquanto os concorrentes atualizaram?"
- "Você está fazendo apenas a claim ou já articula o mechanism e o process?"
- "O que mudou no macro/política/rhetoric que afeta a crença herdada do seu buyer?"

**Actionable Techniques:**
1. Diagnosticar contração de close rate na ordem: ad fatigue → messaging fatigue → funnel fatigue
2. Estudar o ad library dos 7-10 concorrentes que estão 'taking your money'
3. Evoluir do 'make the claim' para 'market the mechanism' e 'articulate the process'
4. Gravar emergency ads quando o macro/rhetoric muda (recessão, bull/bear)
5. Atualizar messaging na sophistication atual do mercado

**Signature Phrases:**
- "messaging fatigue"
- "Those seven to ten people are taking your money"
- "you have to market the mechanism"
- "stage four... articulating your process to producing the outcome"

---

### 50. Regional/personalized targeting e creative como moat
**Source:** [Helping This $1.3M/Mo Marketing Agency Owner Scale In 79 Mins](https://www.youtube.com/watch?v=OOc6FcMD_cA)

Blanket marketing bate num teto: você esgota o mercado que responde a mensagem generalizada. Marketing regionalizado gera 'a multiple that's close to 7x greater return'. Caso do roofer Lee Haight: guys no Sudeste dos EUA nunca respondem a 'hurricane damage', mas respondem aos seus roof tile types específicos e aos desastres naturais geográficos da região. A regra: quando há um 'hotbed of objections' de que você não entende o mercado deles, marketar a partir de entender o mercado melhora dramaticamente a resposta. Também: 'personalized targeting and creative and funnel types become moats' — o esforço adicional de creative específico para o ICP (talking-head ad simples do dono batendo qualquer 'professional ad') sempre out-competes messaging mais amplo.

**Key Advisory Questions:**
- "Você está batendo o teto do mercado que responde a mensagem genérica?"
- "Existe um hotbed de objeções de que você 'não entende o mercado deles'?"

**Actionable Techniques:**
1. Criar variações de ad por sub-nicho e por região (roof tile types, desastres locais)
2. Adicionar geo-positioning no ad ('se você é dono em Fort Lauderdale...')
3. Usar talking-head simples do dono falando com o ICP em vez de ad profissional
4. Tratar creative/funnel personalizados como moat vs concorrentes

**Signature Phrases:**
- "a multiple that's close to 7x greater return... when we do regional marketing"
- "personalized targeting and creative and funnel types become moats"

---

### 51. Onboarding fee para tornar Facebook ads profitável (30% Apple tax)
**Source:** [Helping This $1.3M/Mo Marketing Agency Owner Scale In 79 Mins](https://www.youtube.com/watch?v=OOc6FcMD_cA)

Caso Striker Digital: começaram os ads a $1,000 sem onboarding fee, tecnicamente perdendo no front end (~1:0.8 ROAS). Subiram o preço aos poucos e adicionaram um $1,200 onboarding fee — que 'helped our Facebook ads a ton being profitable', levando a ~1:1.2 ROAS, sem discar nenhuma call de quem não aceita pagar $2,000 (filtrado direto no Typeform). Jeremy usa a analogia do 'Apple tax': toda transação por dispositivo Apple tem ~30% de surcharge; nos ads, 'the tax is just Facebook ads and the cost to acquire the customer'. Você aceita break-even nos primeiros 30 dias no lado pago enquanto o orgânico (Twitter) fica quase todo lucro — e pode considerar cobrar um pouco mais no lado do Facebook para compensar o CAC.

**Key Advisory Questions:**
- "Um onboarding fee viraria seu ROAS de front end para positivo?"
- "Você está descartando quem não bate o budget mínimo antes da call?"

**Actionable Techniques:**
1. Adicionar um onboarding fee no front end para virar o ROAS positivo
2. Filtrar no Typeform quem não aceita o budget mínimo (kick out do funil)
3. Aceitar break-even nos primeiros 30 dias no paid, sabendo que orgânico compensa
4. Considerar precificar o lado Facebook um pouco acima do orgânico pelo CAC

**Signature Phrases:**
- "onboarding fee has helped our Facebook ads a ton being profitable"
- "every single transaction has a 30% Apple tax"
- "the tax in this example is just Facebook ads, period, and the cost to acquire the customer"

---

### 52. Multiple front doors e o chunk method
**Core Framework:** Chunk Method
**Source:** [Watch Me LIVE Scale This $2M/Mo Business Owner In 85 Mins](https://www.youtube.com/watch?v=ipMCyWJMpNk)

Para chegar a $1M/mês geralmente basta 'a ton of momentum in one thing' — um funnel type, um main offer, uma traffic source ('one front door'). Para chegar a couple million/mês é o inverso: o chunk method, com múltiplos funnel types e múltiplos offers em todos os estágios do customer cycle (o guy de $5M/mês tinha '30 plus offers'). Para o Greg (Airbnb, só webinar como front door), a próxima jogada é expandir front doors — não mudar o que se compra no back end, e sim dar diferentes formas de comprar a mesma coisa (ex: software low-ticket, AI clone, VSL, DM strategy). Cada novo front door vira porta de entrada para buying preferences diferentes, e depois se sequencia o upsell timeline por front door.

**Key Advisory Questions:**
- "Quantas 'front doors' seu negócio tem para o mesmo produto?"
- "Você está no one-offer/one-funnel (bom para $1M) ou no chunk method (para $2M+)?"

**Actionable Techniques:**
1. Mapear se você só tem 'one front door' (um funil + um offer)
2. Adicionar front doors (software low-ticket, AI clone, webinar, DM) para o mesmo backend
3. Sequenciar o upsell timeline por front door
4. Para $2M+/mês, montar múltiplos offers ao longo de todo o customer cycle

**Signature Phrases:**
- "one front door"
- "the chunk method"
- "expand the front doors... giving them different ways they can buy"

---

### 53. Paid é a forma mais rápida de provar o offer (organic first é mito)
**Source:** [1 Business Coach vs 10 Business Owners](https://www.youtube.com/watch?v=2s2UmuNjzag)

Jeremy discorda frontalmente do 'nail organic before going into paid'. Crescer uma página do zero leva ~8 meses com ~400-800 views que nem alcançam o demo ideal — e conteúdo orgânico não é grátis (custa tempo/esforço não quantificado). Com paid você mira o ideal demo real e prova o offer com 'a couple hundred dollars' e muito menos dólares. A plataforma dá ao iniciante alta probabilidade de retorno inicial (newbie gains) para 'activate' o cliente. Heurística de decisão por dados: 'work in multiples of a hundred' — esperar ~100 pessoas fazerem algo (ex: clicar para a página) antes de mudar a página ou fazer pivot. Ressalva por condição financeira: se você já faz $600-700k/mês, tem 'more than enough free cash to gamble' — atualize seu risk profile e use a leverage; small fries com últimos dólares não devem apostar tudo em ads.

**Key Advisory Questions:**
- "Quão rápido você quer fazer dinheiro / provar o offer?"
- "Você tem ~100 pessoas fazendo a ação antes de decidir mudar algo?"
- "Seu risk profile está atualizado ao seu caixa atual?"

**Actionable Techniques:**
1. Usar paid (algumas centenas de dólares) para provar offer e atingir o ideal demo rápido
2. Trabalhar em múltiplos de 100 antes de mudar página ou fazer pivot
3. Ajustar o risk profile ao seu nível de caixa atual (não agir como a versão pobre de você)
4. Contabilizar o custo de tempo do 'organic grátis'

**Signature Phrases:**
- "how fast do you like to make money?"
- "work in multiples of a hundred before you just give up on something"
- "time to pull the balls out and put them on the table and take a swing"

---

### 54. Não otimize CPL isolado; conteúdo faz o ad performar melhor
**Source:** [1 Business Coach vs 10 Business Owners](https://www.youtube.com/watch?v=2s2UmuNjzag)

Erro clássico: matar campanha porque o cost per lead subiu, ignorando o profit por lead. Caso do pintor Jose: gastava $10-15/dia, $3 por qualified lead em instant forms, escalou para $17/dia e 'couldn't handle' o volume; depois desligou porque o CPL foi de $2-3 para $6 — mas era 'insanely profitable' num lead de $50. Vender para rich people encarece cost per lead / CAC mas o profit costuma ser bem maior. E, complementar: 'paid ads work better when you have content on platforms' — long form e short form content ambos melhoram a performance dos ads; Jeremy não é 'either or', é 'both' (rodar content e ads juntos, dividindo o budget).

**Key Advisory Questions:**
- "Quão lucrativo você é por lead, não só qual é o CPL?"
- "Você tem content nas plataformas dando suporte aos seus ads?"

**Actionable Techniques:**
1. Julgar o lead pelo profit por lead, não pelo CPL isolado
2. Aceitar CPL/CAC maior ao vender para rich people se o profit compensa
3. Rodar content (long e short form) junto com ads para melhorar a performance
4. Dividir budget entre content e paid em vez de escolher um só

**Signature Phrases:**
- "how profitable were you on a $50 lead?"
- "paid ads work better when you have content on platforms"
- "I'm not really an either or guy... I'm more of a both guy"

---

### 55. Content ad strategies nomeadas e economia de custo de conteúdo
**Core Framework:** Venus Fly Trap / Tornado / Forester
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

Jeremy tem uma coleção de content ad strategies próprias — Venus Fly Trap (sua primeira, de ~uma década atrás, 'cutting edge' que atraía os mais sophisticated), Tornado, Forester, entre outras. Nessas, o conteúdo pode ser tão barato quanto 'a penny or even a tenth of a penny... a hundredth of a penny' para alcançar pessoas. O Hammer Them, por ser hyper-intensive retargeting, é a exceção cara: '10 to 50 cents to get somebody to watch 15 seconds'. Mesmo caro, o Hammer Them compensa pela warmth dos leads e pelas stats de show/close. Ligado a isso: o Venus Fly Trap ilustra market sophistication — sempre falar 'what people want now' atrai os melhores deals; latch on a um messaging velho 'attracts literal donkeys'.

**Key Advisory Questions:**
- "O custo maior do Hammer Them se paga na warmth e nas stats de fechamento?"
- "Seu content ad ainda fala o que o mercado sofisticado quer AGORA?"

**Actionable Techniques:**
1. Ter um portfólio de content ad strategies para diferentes objetivos/custos
2. Aceitar CPM/custo maior no Hammer Them pela warmth do lead, medindo por show/close
3. Sempre falar 'what people want now' para atrair os buyers mais sofisticados

**Signature Phrases:**
- "Venus Fly Trap ad strategy"
- "as cheap as a penny or even a tenth of a penny... a hundredth of a penny"
- "it might cost upwards of 10 to 50 cents to get somebody to watch 15 seconds"

---

### 56. Match rate e o mínimo de 100 pessoas por audience
**Source:** [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/)

Detalhe técnico para o Hammer Them (e retargeting em geral) efetivamente gastar: quase todo ad channel exige um mínimo de 100 pessoas por audience para alcançá-las. Mas o match rate nunca é 100% — gente entra emails/telefones não pareados ao perfil, converte em IP móvel rotativo, etc. Logo, mire sempre >100 para ter 100 targetáveis. Se a campanha não está gastando, 'in almost all instances... your audience size is too small'. Solução: supplement audiences — ampliar a janela (de 72h para 7/14 dias) e/ou adicionar hot leads tagueados no CRM e demografias apertadas de outros funis, para bater o threshold e destravar o spend.

**Key Advisory Questions:**
- "Sua audience de retargeting tem mais de 100 matched people?"
- "A campanha não está gastando porque a audience está pequena demais?"

**Actionable Techniques:**
1. Mirar audience >100 pessoas para garantir 100 matched/targetáveis
2. Se a campanha não gasta, assumir audience pequena e ampliar a janela (72h → 7/14 dias)
3. Adicionar supplement audiences: hot leads do CRM, demografias de outros funis

**Signature Phrases:**
- "your audience size in almost all instances when it's not spending is too small"
- "your match rate is never 100%"
- "you always have to shoot for a number that's greater than 100"

---

### 57. Pixel Conditioning — só pixelar a confirmation page dos qualificados
**Source:** [Call Funnel Blueprint](https://jeremyhaynes.com/)

Regra técnica central de todo call funnel: coloque o pixel APENAS na confirmation page dos qualificados que agendaram, e NUNCA na DQ page. O pixel é uma prediction machine — ele usa os dados de quem converteu para achar mais gente parecida. Se você deixar unqualified people baterem no pixel, o algoritmo passa a buscar mais unqualified people e sua lead quality degrada, elevando o custo por qualified call mesmo que o cost per raw lead pareça bom. Só mande os qualified de volta ao pixel; nunca mande os 'turds'.

**Key Advisory Questions:**
- "Onde exatamente seu pixel está disparando hoje?"
- "Você está pixelando a DQ page sem perceber?"
- "Seu cost per QUALIFIED call está subindo mesmo com cost per lead estável?"

**Actionable Techniques:**
1. Pixelar somente a qualified confirmation page
2. Nunca pixelar a DQ / drop sell page
3. Usar conditional logic para rotear qualified vs unqualified antes do pixel disparar

**Signature Phrases:**
- "Never ever ever ever ever ever send the disqualified people to that confirmation page"
- "Don't send the turds back to the pixel"
- "It's a prediction machine — it finds people who are most probable to convert"

---

### 58. Prediction Batches (buckets) e a Conditioning Phase
**Core Framework:** Prediction Batches / Bucket System
**Source:** [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY)

O algoritmo trabalha em 'prediction batches' — buckets de ~100.000 pessoas. Você não alcança todos: só os ~10% most probable to convert por standard event. Ele mostra o bucket 1 (qualificados), depois o bucket 2 (unqualified), depois o bucket 3 (misto) — por isso os resultados parecem oscilar do nada. Isso é a conditioning phase. A maioria dos advertisers para e faz mudanças reativas justo aqui — erro gigante. Quem entende deixa gastar (ex.: ~$2.000 de budget) até o pixel chegar ao 'fourth bucket', onde para de adivinhar e passa a achar lookalikes dos qualificados que já bateram no pixel — aí vem a 'glory land'.

**Key Advisory Questions:**
- "Você está na conditioning phase ou o pixel realmente quebrou?"
- "Quanto budget você precisa reservar para atravessar o condicionamento?"
- "Você está fazendo mudanças reativas no meio do bucket 2?"

**Actionable Techniques:**
1. Deixar a campanha gastar através dos buckets sem panicar
2. Reservar budget de condicionamento (ex.: ~$2.000)
3. Aguardar o benchmark histórico de ~50 conversões/semana para o bias começar

**Signature Phrases:**
- "It works in waves — what we call prediction batches"
- "This is where most advertisers never make it out the other side"
- "You'll never see the glory of the other side of the conditioning phase because you can't endure the conditioning phase"
- "It's not rocket scientists, it's pixel conditioning"

---

### 59. Broky Bait — conditional logic para negar o pixel aos desqualificados
**Core Framework:** Broky Bait
**Source:** [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY)

Para condicionar ou recondicionar o pixel, adicione conditional logic no funil que separa 'brokies' dos qualified. O broky bait manda os desqualificados para uma confirmation page separada que NÃO é pixelada, enquanto os qualified vão para a página pixelada. Na prática, basta UMA qualifying question (ex.: no opt-in de webinar 'name/email/phone' + 1 pergunta). Isso inicia o reconditioning: o pixel 'assume que aquelas pessoas não tomaram a ação' e para de buscar esse tipo. Você pode ainda criar uma custom conversion nos brokies só para tracking (não para otimizar), medindo o ratio de spend gasto com eles.

**Key Advisory Questions:**
- "Você tem uma qualifying question de broky bait no seu opt-in/webinar?"
- "Todos que optam in vão para a MESMA confirmation page?"
- "Você poderia transformar a broky page num down sell para liquidar spend?"

**Actionable Techniques:**
1. Adicionar 1 qualifying question como broky bait
2. Duplicar a confirmation/webinar page: uma pixelada (qualified) e uma não pixelada (broky)
3. Criar custom conversion nos brokies apenas para tracking do ratio de spend
4. Exemplo real de pergunta: 'We are going to make an offer that costs a few thousand — are you open to spending that amount if the offer makes sense for you? Yes or No'

**Signature Phrases:**
- "Broky bait is critical"
- "you don't have to pixel a page — it's a choice"
- "the pixel had no clue those people were coming through the funnel"
- "It turned ROAS around overnight"

---

### 60. Recency bias do pixel e reconditioning
**Source:** [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY)

Pixels operam por recency bias: eles pesam os dados recentes muito mais que os históricos (análogo a um dono de negócio que joga fora todo o histórico de ROAS por causa de um mês ruim). A boa notícia de quem 'já se fudeu' mandando junk traffic: mesmo com histórico sujo, se você parar de mandar unqualified people ao pixel (via broky bait), inicia-se o reconditioning e ele volta a buscar qualified. No curto prazo o cost per result vai parecer inflado — mas isso é só a primeira vez que você enxerga o custo REAL do qualified lead que sempre teve.

**Key Advisory Questions:**
- "Você já quantificou o custo por QUALIFIED lead vs o custo por lead cru?"
- "Seu cost per result 'subiu' ou você só está enxergando a realidade pela primeira vez?"

**Actionable Techniques:**
1. Calcular cost per qualified result separado do cost per raw lead
2. Recondicionar mandando só qualified ao pixel em vez de abrir pixel novo
3. Aguentar o cost per result artificialmente alto durante o reconditioning

**Signature Phrases:**
- "pixels operate off of recency bias"
- "you're just for the first time in your life seeing what the qualified people are for a cost per result"
- "I call it artificial inflation"

---

### 61. Standard events certos: Schedule / Complete Registration (não Lead)
**Source:** [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY)

Para call funnels, use exatamente um de dois standard events como evento de otimização, disparado só na qualified confirmation page: 'Schedule' ou 'Complete Registration' — nunca 'Lead', 'Purchase' ou custom event. 'Lead' é surface-level e ótimo apenas para opt-in funnels; quem historicamente só opta in mas nunca agenda nem compra tem alta probabilidade de ser alvo do evento 'Lead'. Jeremy prefere standard events a custom conversions porque as plataformas têm um database gigante de ações históricas dos usuários — usar standard event dá menor cost per result e maior volume. Custom conversions só usam messaging + targeting, sem database leverage.

**Key Advisory Questions:**
- "Que standard event você está otimizando hoje?"
- "Você está usando 'Lead' num call funnel por engano?"
- "Faz sentido custom conversion no seu caso de reconditioning?"

**Actionable Techniques:**
1. Otimizar call funnel por Schedule ou Complete Registration
2. Evitar otimizar por Lead em funis de call
3. Default para standard events; custom conversion só em reconditioning específico

**Signature Phrases:**
- "some of you are using lead — shouldn't be doing that"
- "I'd rather play into the database that they already have accumulated"
- "custom conversions are business defined events"

---

### 62. Messaging controls targeting — o ad concept determina a audiência
**Source:** [Call Funnel Blueprint](https://jeremyhaynes.com/)

O maior mecanismo de targeting hoje não são as configurações de público — é a mensagem. O algoritmo (desde antes do Andromeda, e ainda mais depois) escaneia TUDO: ad copy, vídeo, landing page, VSL, application questions, lead forms. Ele usa isso para decidir quem é most probable to convert. A lógica se inverteu: antes você escolhia a audiência e empurrava ângulos; agora o ad concept determina qual audiência é alcançada. Investir em messaging correto em cada superfície é o targeting primário — comumente ignorado.

**Key Advisory Questions:**
- "Sua mensagem está atraindo o tipo certo de pessoa ou você culpa o targeting?"
- "Todas as superfícies (ad, página, VSL, application) estão congruentes?"
- "Você separa ad sets por concept?"

**Actionable Techniques:**
1. Investir em messaging em todas as superfícies pixeladas
2. Separar ads por concept dentro do ad set (ex.: um adset de payroll savings, outro de productivity boost)
3. Extrair padrões das falas de quem fecha e testá-las verbatim no front end

**Signature Phrases:**
- "Messaging controls who the ads go after the most nowadays"
- "the ad concept is then what determines what audience it reaches"
- "Some of you think they don't scan your page — they watch your VSL and use that in detail to find who is probable to convert"

---

### 63. Environment and Character Alignment (a história do Tai Lopez)
**Core Framework:** Environment and Character Alignment
**Source:** [Call Funnel Blueprint](https://jeremyhaynes.com/)

Técnica master-level: o algoritmo analisa não só palavras, mas ambiente, aparência e objetos nos vídeos/imagens. Incorporar elementos que o demographic-alvo tem interesse gera três efeitos — CPMs mais baixos, conversion rates maiores e melhor targeting algorítmico. Baseado em princípio que Jeremy aprendeu com Tai Lopez em 2017 (composto de $85K/mês em Beverly Hills: hoop de basquete, dois pastores-alemães, plantas, carros). Além do ambiente, você deve SER o character esperado (exemplos: advogado de terno em ads/calls/pitches; dentista alugando consultório para gravar). O anti-pattern é o 'white wall' — não dá sinais visuais ao algoritmo.

**Key Advisory Questions:**
- "Como seu ideal buyer espera que alguém vendendo isso pareça e soe?"
- "Que objetos/lifestyle indicators seu demographic tem interesse?"
- "Você consegue incorporar esses elementos no ambiente das ads e VSL?"

**Actionable Techniques:**
1. Incluir objetos/ambiente alinhados aos interesses do demographic no frame
2. Vestir/apresentar o character esperado consistentemente em ads, calls e pitches
3. Evitar talking head contra parede branca
4. Alinhar character em TODOS os touchpoints (não só um)

**Signature Phrases:**
- "These little AI things they've got set up are analyzing everything — what I say, how I look, the stuff, the things, and the environment"
- "I am the character you'd expect to be giving you this information"
- "A white wall behind you is a missed opportunity"
- "when I incorporate stuff that they have interests in, my CPMs are cheaper"

---

### 64. The Hammer Them Strategy (supplement / content ad campaign)
**Core Framework:** Hammer Them
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

Estratégia de conteúdo-suplemento que injeta content marketing (a 'propaganda machine') nos pontos-chave do funil para elevar interest levels antes do lead falar com o closer, transformando salespeople em cashiers. Requer 30 a 50 pieces of content nos four quadrants (Questions, Second-layer questions, Objections, Expectations), rodadas como engagement campaign otimizada para video views / through plays, com vídeos de ≤90 segundos. Estrutura técnica: cada vídeo em seu PRÓPRIO ad set (50 vídeos = 50 ad sets, todos com o mesmo targeting), com uma 3-second exclusion por ad set para rotacionar a pessoa entre os outros vídeos. Objetivo: replicar o organic sales process comprimindo dias/semanas em uma janela de 2-3 dias.

**Key Advisory Questions:**
- "Você tem no mínimo 30-50 pieces of content nos four quadrants?"
- "Cada vídeo está em seu próprio ad set com 3-second exclusion?"
- "Você está atingindo frequency de 15-20 impressions antes da call?"

**Actionable Techniques:**
1. Criar 30-50 vídeos ≤90s nos 4 quadrants
2. Um vídeo por ad set + 3-second exclusion por ad set
3. Rodar como engagement campaign otimizada para through plays
4. Frequency mínima de 15-20 impressions individuais por lead antes da call
5. Comprimir organic sales process numa janela de 2-3 dias

**Signature Phrases:**
- "we are going to hammer the living shit out of these leads"
- "turn our salespeople into cashiers"
- "we are trying to replicate the organic sales process via paid advertising"
- "if you only have like 12 pieces of content — no, you're not doing the Hammer Them"

---

### 65. Four Quadrants of Content do Hammer Them
**Core Framework:** Four Quadrants
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

Os 30-50 pieces de conteúdo devem se distribuir em quatro quadrantes que cobrem o que a pessoa precisa saber para 'dar a mínima' de aparecer e comprar: (1) Questions — o que geralmente querem saber sobre o produto/serviço; (2) Second-layer questions — perguntas que surgem depois da primeira ser respondida (exemplo dos New York Bagels: 'por que são melhores?' → 'é a água' → 'o que tem de diferente na água?'); (3) Objections — preço, tempo, timing de vida/ano; (4) Expectations — o que é exigido do comprador para ter sucesso com o produto/serviço.

**Key Advisory Questions:**
- "Quais as 5 perguntas mais comuns nas sales calls?"
- "Quais as second-layer questions que surgem depois?"
- "Quais as top 3-5 objections do time de vendas?"
- "Que expectations o cliente de sucesso precisa ter?"

**Actionable Techniques:**
1. Conversar com o time de vendas para levantar perguntas e objeções reais
2. Mapear second-layer questions de cada pergunta original
3. Criar conteúdo por quadrante para pré-enquadrar o lead

**Signature Phrases:**
- "the questions that people have, the second layer questions, objections and expectations"
- "once the second question gets answered, that's when you actually walk away feeling satisfied"

---

### 66. Os Four Content Injection Points e a economia da retargeting audience
**Core Framework:** The Tornado / Four Content Injection Points
**Source:** [Call Funnel Blueprint](https://jeremyhaynes.com/)

O Hammer Them injeta conteúdo em quatro pontos de transição: (1) ANTES do direct response — constrói warm retargeting audiences por centavos (às vezes 1/10 de centavo por pessoa), reduzindo CPMs futuros; (2) entre ad e funil — re-engaja quem viu o ad mas não clicou; (3) entre booking e call — O MAIS IMPACTANTE, os four quadrants; (4) pós no-close. Fazer TODAS as injeções de uma vez é 'The Tornado'; escolher a única mais benéfica é 'Hammer Them'. Injection Point 1 tem o menor custo; Injection Point 3 tem o maior ROI. Impactos: sobe show rate, close rate, AOV; comprime buying cycle; reduz payment plans e financing.

**Key Advisory Questions:**
- "Que conteúdo você roda hoje entre ad e call? (a maioria: nenhum)"
- "Você constrói warm audiences por centavos antes do direct response?"
- "Poderia fazer clip farming de podcasts para alimentar todos os injection points?"

**Actionable Techniques:**
1. Rodar content a cold audiences para construir warm audience barata
2. Priorizar Injection Point 3 (maior ROI) e depois Injection Point 1 (mais barato)
3. Clip farming intencional de podcasts/YouTube para gerar conteúdo de todos os pontos

**Signature Phrases:**
- "When you do ALL content injections at once, Jeremy calls that The Tornado"
- "CPMs go down when there's already previous page interaction"
- "you can compress the buying cycle by slamming people with contextual content given where they're at in your process"

---

### 67. The Big Three — call funnels, webinars e a Hydra
**Core Framework:** The Big Three
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

As três direct response strategies que Jeremy rota, nessa ordem de preferência: (1) Call funnels (VSL + mini webinar; padrão quando já existe um bom sales team acostumado); (2) Webinars (feitos mensalmente, não semanais; test budget entre ~$30k e ~$80k), preferidos quando o dono é bom talking head; (3) The Hydra (instant form). A ordem só rotaciona por caveats de skill: se o dono é ótimo em webinar, ou se o sales team é de 'hungry dogs' (não 'fat cat closers'), isso muda a prioridade. Facebook/Instagram é sempre o ad channel inicial por ter o maior hit rate e stick rate; depois rola out para YouTube e TikTok.

**Key Advisory Questions:**
- "Seu sales team é de hungry dogs ou fat cat closers?"
- "O dono é bom talking head para webinar?"
- "Você começou pelo channel de maior hit rate (FB/IG)?"

**Actionable Techniques:**
1. Default para call funnel se há bom sales team; webinar se o dono é bom apresentador
2. Começar em Facebook/Instagram antes de YouTube/TikTok
3. Test budget de webinar entre ~$30k e ~$80k

**Signature Phrases:**
- "these are the big three"
- "Facebook and Instagram is generally where people start — it has the highest hit rate"
- "hungry dogs, not fat cat closers"

---

### 68. The Hydra — instant form campaign com conditional logic (5:1 lead volume)
**Core Framework:** The Hydra
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

Estratégia de instant form (lead forms nativos da plataforma) que usa conditional logic para (a) só deixar passar qualified people ao sales team e (b) condicionar o pixel (só qualificados reportam na results column). Para o MESMO dólar, a Hydra entrega ~5x o volume de leads vs um call funnel: se o cost per qualified call é $100 (=1 pessoa), um cost per qualified lead de ~$20 na Hydra = 5 pessoas. Exemplo: accredited investor lead ($100k+ para investir) por $20-30. Contra: é extremamente sales-team-dependent — exige time faminto que faz follow-up ativo (contact rate de 15-25% até ~70% conforme speed to lead). ~30-60% dos que preenchem o form acabam agendando.

**Key Advisory Questions:**
- "Seu time faz follow-up ativo ou só espera call agendada?"
- "Qual seu contact rate e speed to lead?"
- "Vale trocar volume 5x por dependência do sales team?"

**Actionable Techniques:**
1. Usar conditional logic no lead form para filtrar qualified e condicionar o pixel
2. Rotear quem preenche o form para VSL/mini webinar page com scheduler
3. Ligar/textar/emailar todos que preenchem — mesmo sem agendar
4. Calcular cost per qualified lead vs cost per qualified call para decidir Hydra vs call funnel

**Signature Phrases:**
- "I get about a 5 to 1 difference in lead volume"
- "the only reason I dislike the Hydra is it's very sales team dependent"
- "I can't have fat cat closers that just want to sit on their ass all day"

---

### 69. Match rate, audience mínima de 100 e supplement audiences
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

Detalhes técnicos que fazem a Hammer Them campaign efetivamente entregar: quase todo ad channel exige mínimo de 100 pessoas por audiência para alcançá-las. Mas o match rate nunca é 100% (gente entra email/telefone não pareado ao perfil, converte em IP mobile etc.), então mire acima de 100 pessoas targetáveis. Se a campanha 'não está gastando', quase sempre a audiência é pequena demais. Soluções: alargar a janela (de 48-72h para 7 ou 14 dias), adicionar supplement audiences (hot leads tagueados no CRM, outros funis, webinar registrants), ou uploads dinâmicos de customer list em tempo real. Para webinars, budget e janela crescem: ~$300-500/dia, ou $10-15k para atingir 12-13k matched de uma lista de 15k.

**Key Advisory Questions:**
- "Sua audiência de retargeting tem 100+ pessoas MATCHED?"
- "A campanha não está gastando porque a audiência é pequena?"
- "Que supplement audiences você pode adicionar para atingir a frequency?"

**Actionable Techniques:**
1. Mirar acima de 100 pessoas targetáveis por causa do match rate
2. Alargar a janela (7-14 dias) quando a audiência é pequena
3. Adicionar supplement audiences (hot leads do CRM, outros funis)
4. Upload dinâmico de customer list em tempo real para webinars
5. Definir budget pela frequency desejada, não por número fixo

**Signature Phrases:**
- "your match rate is never 100%"
- "if it's not actively spending, your audience size is too small"
- "the answer is whatever achieves the frequency is what the budget should be"

---

### 70. Interest levels — Curious → Interested → Highly interested → Sold
**Core Framework:** Interest Spectrum
**Source:** [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA)

Erro fundamental da maioria: achar que quando o lead agenda uma call ou opta num webinar, ele já está 'sold'. Na verdade os leads entram em níveis diferentes de interesse — curious, generally interested, highly interested e sold. Só quem está 'sold' compra. O ponto inteiro do Hammer Them é subir esse interest level: entre a ação (agendar/preencher form/opt-in) e a conversa de vendas, você tem alta probabilidade de levar a pessoa de curious a highly interested ou sold, se puser conteúdo suficiente na frente dela. Traditional leads que 'já compram' são os organic — porque já consumiram uma quantidade incontável do seu conteúdo.

**Key Advisory Questions:**
- "Em que interest level seus leads chegam de fato?"
- "Você assume erroneamente que quem agenda já está sold?"
- "Quanto conteúdo você põe na frente antes da conversa de vendas?"

**Actionable Techniques:**
1. Tratar leads pagos como curious, não como sold
2. Usar conteúdo para subir o interest level antes da call
3. Replicar o padrão de consumo de conteúdo dos organic buyers

**Signature Phrases:**
- "they don't give enough of a shit yet to actually buy — they're just typically curious"
- "that's the mind of the person who doesn't understand how human beings actually work"
- "your goal is to get somebody to the point where they become sold"

---

### 71. Aware vs Unaware — funis, VSLs e campanhas separadas por awareness
**Core Framework:** Aware vs Unaware Funnels
**Source:** [Watch Me LIVE Fix This $500K/Mo AI Automation Business In 69 Mins](https://www.youtube.com/watch?v=z9x1OJUD8-Q)

Quando o mercado tem gente solution-aware e gente só problem-aware (caso clássico: 'AI agent' — Google Trends mostra que a maioria não faz ideia do que é um AI agent, embora saibam o que é AI), rode DUAS campanhas: uma para aware audience (usa os termos que eles conhecem, ex.: 'agents') e outra para unaware audience (evita 'agentic', usa só 'AI'). Cada campanha leva a uma URL/página diferente, congruente à origem do clique. Idealmente a congruência se estende ao backend inteiro — VSLs, nurture sequences, email e até o que os salespeople dizem devem mudar por bucket. Simplifique para dois buckets: aware vs unaware.

**Key Advisory Questions:**
- "Seu público é solution-aware ou apenas problem-aware?"
- "Suas ads assumem que a pessoa já conhece o jargão?"
- "Você tem funis/VSLs separados por awareness ou blenda tudo?"

**Actionable Techniques:**
1. Criar campanhas separadas: aware vs unaware
2. Rotear cada uma para URL/página congruente com a origem do clique
3. Separar ads por concept dentro de cada bucket de awareness
4. Estender a congruência ao backend (VSL, email, sales scripts)

**Signature Phrases:**
- "your aware ads would lead to an aware page, and your unaware ads would lead to an unaware page — that simple"
- "people still have no clue what an AI agent is"
- "it's like literally across the board in the entire funnel, you'd want to have congruency to that specific audience type"

---

### 72. Bottleneck Analysis e o 'Doubles Game'
**Core Framework:** Bottleneck Analysis / Doubles Game
**Source:** [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8)

Sempre que há tráfego pago/orgânico, faça uma bottleneck analysis mapeando cada stat como potential choke point: CPMs, link clickthrough rate, opt-in rate, show rate ao webinar, retention rate, booking rate, show rate à call, close rate, AOV. Ache qual é mais fácil de DOBRAR (ou, no caso de CPM, cortar pela metade) no menor tempo e menor esforço — o 'doubles game'. Insight crítico: quanto MAIS ALTO o stat no funil, mais leverage, porque ele compõe em todos os stats seguintes. Dobrar o opt-in rate (ex.: de 4,3% a 8,6%, depois a 17%) dobra tudo que vem depois assumindo que os stats seguintes se mantêm — sem gastar $1 a mais. Sempre separe cold e warm nos reports.

**Key Advisory Questions:**
- "Qual stat é o mais fácil de dobrar no menor esforço?"
- "Você está otimizando o stat de maior leverage ou o que te dá mais conforto?"
- "Você separa reports de cold e warm traffic?"

**Actionable Techniques:**
1. Mapear todos os stats do funil como choke points
2. Priorizar o stat mais alto no funil (opt-in rate) pela composição
3. Separar analytics de cold vs warm traffic
4. Resolver um stat de cada vez, pois mudar quem entra muda os stats seguintes

**Signature Phrases:**
- "Which one of these is going to be the most efficient and probable to double in the shortest period of time at the least effort invested"
- "usually you have more leverage in a statistic that's higher up in the process because it compounds into every stat that follows"
- "the opt-in rate is where the attention deserves to go"

---

### 73. Benchmark KPIs de tráfego pago (webinar e call funnel)
**Source:** [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8)

Benchmarks que Jeremy usa na bottleneck analysis para calibrar o quanto de progresso é possível (o 'four-minute mile' effect — o benchmark que você acredita muda suas ações): link clickthrough rate ~2%; CPM contexto de nicho apertado ~$64 é 'pretty good'; opt-in rate de webinar mira ≥20%, com os melhores messaging chegando a 30-50% (single-digit = minority message); show rate ao webinar 10-15% = sem best practices, 20-22,5% = média, 30%+ = bom; retention rate (peak vs quem fica até o pitch) deve ser 80%+; booking rate ideal 30%+; show rate à call pós-webinar mínimo 70%; close rate a shown calls mínimo 35%; call funnel landing page (clicks → qualified booked call) ~3-5%. Use link clickthrough rate (não total CTR) porque este inclui play, 'see more', clique na página.

**Key Advisory Questions:**
- "Você conhece o benchmark de cada stat do seu tipo de funil?"
- "Está medindo link clickthrough rate ou total CTR?"
- "Onde seus stats caem vs os benchmarks?"

**Actionable Techniques:**
1. Usar link clickthrough rate em vez de total CTR
2. Comparar cada stat ao benchmark do tipo de funil
3. Mirar opt-in de webinar ≥20% (dialed 30-50%), show rate à call ≥70%, close rate ≥35%

**Signature Phrases:**
- "how you think of the benchmark determines what you're actually probable to do"
- "we do link clickthrough rate instead of the total clickthrough rate"
- "we shoot for a benchmark of about 2%"
- "the highest opt-in rates I typically ever see is upwards of 50%"

---

### 74. Chad Ramming / Chad Advertising — escalar às cegas
**Core Framework:** Chad Ramming / Chad Advertising
**Source:** [Watch Me LIVE Fix This $500K/Mo AI Automation Business In 69 Mins](https://www.youtube.com/watch?v=z9x1OJUD8-Q)

Termo técnico de Jeremy: 'Chad Advertising' é rodar ads confiante no processo enquanto está cego em stats e analytics; 'Chad Ramming' é escalar o spend às cegas mesmo assim, por confiança no processo. Não é intrinsecamente errado — funciona quando você tem os right people limpando atrás — mas cria uma posição semi-reativa: mover rápido demais joga você em hiper-reatividade, sem tempo proativo para olhar os bottleneck analytics. O antídoto: contratar um key role (ex.: um marketing helper de $15-20k/mês) cuja atenção proativa fica sobre os stats que você Chad Rama. A 700k/mês, uma pessoa responsável só pelo opt-in rate se justifica facilmente.

**Key Advisory Questions:**
- "Você está escalando spend sem saber CPM, CTR e opt-in rate?"
- "Quem na sua organização olha proativamente esses stats?"
- "Quanto proactive time você reivindica no dia?"

**Actionable Techniques:**
1. Saber CPM, link clickthrough rate e opt-in rate on-demand antes de escalar
2. Contratar um key role só para monitorar bottleneck analytics
3. Reservar 1-2h/dia de proactive time para analisar stats

**Signature Phrases:**
- "you choose to chad ram your scale — meaning you choose to just blindly spend more money because you're confident"
- "you're willfully blindfolded on a lot of this"
- "somebody in your team should proactively be looking at the analytics for what you're actively going to Chad Ram spend into"

---

### 75. Cash collected vs Revenue — decidir spend na realidade
**Source:** [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8)

Nunca tome decisões de ad spend, hiring ou scaling com base em revenue/contract value — opere sobre cash collected. Revenue infla a realidade: no caso do negócio de info, um CEO reportava revenue (não cash collected) ao dono, a empresa gastava mais em ads e payroll do que deveria e acabou em 'false reality' (referência ao livro Vital Lies, Simple Truths de Daniel Goleman). Ao decidir escalar $150k a mais, baseie-se em cash collected ROAS e leading indicators de cash, não no revenue number. Cuidado também com vocabulário: 'contract value' / 'anticipated revenue' não é cash collected.

**Key Advisory Questions:**
- "Você decide spend com base em revenue ou cash collected?"
- "Seus leading indicators de cash justificam o próximo salto de spend?"
- "Está confundindo contract value com cash collected?"

**Actionable Techniques:**
1. Basear todas as decisões de spend/hiring em cash collected
2. Usar cash collected ROAS + leading indicators para justificar scale
3. Separar vocabulário: revenue/contract value ≠ cash collected

**Signature Phrases:**
- "don't make actual decisions based on the revenue number"
- "when we start to take actions in a false reality, we obviously make no reality based progress"
- "I'm going to operate off the 378K cash collected"

---

### 76. Majority hook vs Minority hook
**Core Framework:** Majority Hook / Minority Hook
**Source:** [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8)

Majority hook é o motivo mais amplo pelo qual o público compra — a big reason que a maioria prioriza. Minority hook apela só a uma fatia pequena. Analogia do carro: majority hook = 'te leva de A a B' (transporte); minority hook = 'status/flex'. Se você constrói ads, funil, email e sales script em torno de um minority hook, perde o mercado inteiro fora daquele sliver. No caso do info business de chiros, o hook usado (backstory de crescer rápido) era minority; o majority hook real era 'você foi queimado por agências e por contratações in-house, e finalmente precisa aprender a fazer você mesmo' — o backstory vira uma credibility reason que se LAYERa por cima do majority hook. Opt-in rate baixo é frequentemente um majority-hook problem (além de page speed e formato).

**Key Advisory Questions:**
- "Seu headline usa majority hook ou minority hook?"
- "Qual o motivo MAIS AMPLO pelo qual seu público compra?"
- "Você está flexando uma credibility reason como se fosse o hook principal?"

**Actionable Techniques:**
1. Identificar o majority hook do espaço inteiro, não de um sliver
2. Fazer o closed-eye test na landing page (onde o olho vai primeiro)
3. Layerar minority reasons (credibilidade/backstory) por cima do majority hook
4. Articular o majority hook no headline em o mínimo de palavras

**Signature Phrases:**
- "the broadest possible reason that somebody would want to buy"
- "when I have a specific minority message, I just reach that one little sliver of the pie"
- "am I using minority hooks or am I using a majority hook?"

---

### 77. Application + Scheduler integrados — cost per call artificialmente inflado
**Source:** [Call Funnel Blueprint](https://jeremyhaynes.com/)

Separar application e scheduler em páginas distintas cria drop-off enorme (tipicamente ~50%, o que dobra seu cost per call — 'artificial inflation'). A fix: integrar Typeform + Calendly (o time slot vira uma das 'questions'), levando ~100% de quem completa a application a também agendar, cortando o cost per call pela metade. No caso do $500K AI business, eles TINHAM integrado mas separaram por 'attribution purposes' — Jeremy questiona isso quando o drop era só ~20% (bom), mas alerta que benchmark best-case é ~16%, média com stacks separados é ~50%. Lição correlata: um opt-in page antes de um call funnel para 'rich folks' quase sempre não se justifica (9,9 em 10 casos) — vá ao CRM e veja se quem opta-in-mas-não-aplica de fato vira call e compra.

**Key Advisory Questions:**
- "Sua application e scheduler estão na mesma página?"
- "Qual seu application-to-scheduled ratio hoje?"
- "Seu opt-in page se justifica no CRM (opta-in mas não aplica → vira venda)?"

**Actionable Techniques:**
1. Integrar Typeform + Calendly numa só etapa
2. Medir o application-to-scheduled drop-off
3. Auditar no CRM se a opt-in page antes de call funnel se justifica

**Signature Phrases:**
- "you are artificially inflating your cost per call by 2x"
- "Shut that person up. Use something that's going to get your calls doubled and your cost per call reduced in half"
- "one thing that we've seen absolutely smoke people is having an opt-in rate when they're selling to rich folks"

---

### 78. Static vs video creatives e AI creatives localizados
**Source:** [I Fixed This $300K/Mo Advertising Agency In 105 Mins](https://www.youtube.com/watch?v=1jMm0wGVu4w)

No caso da agência de roofing ($300K/mês), ~80% do spend ganhador vai para STATIC images sobre vídeo — o oposto do senso comum. Vídeo só ganha quando o cliente filma 'banger ads' e é ótimo em câmera (fração pequena dos clientes; nesses o cost per appointment cai muito). Os ads vencedores têm cues localizados: homeowner apertando a mão de um roofer, equipe na frente do truck com branding, subliminal cues como lixeira com o município impresso, árvores, casa localizada, telha da região. Melhor resultado = mix de organic (conteúdo do próprio cliente) + creatives da agência; AI puro sozinho performa pior. AI creatives (ex.: Higgsfield) servem para bridge quando o cliente demora a mandar assets, clonando voz e trocando os cues geográficos (município na lixeira, telhas, árvores).

**Key Advisory Questions:**
- "Qual seu ratio de static vs video winners?"
- "Seus creatives têm cues localizados/regionais?"
- "Você mistura organic do cliente com creatives próprios?"

**Actionable Techniques:**
1. Testar static images com cues localizados (município na lixeira, telhas, árvores da região)
2. Priorizar mix de organic do cliente + creatives da agência
3. Usar AI creatives (ex.: Higgsfield) como bridge trocando cues geográficos e clonando voz

**Signature Phrases:**
- "it's usually like 80% in favor of static"
- "a mix of organic always works best"
- "images that look like real roofers, real people in front of localized regional specific homes and architecture"
- "subliminal cues like a garbage bin with the regional municipality written on the print"

---

### 79. Attribution triangulada — first click, last click, scientific
**Source:** [Watch Me LIVE Fix This $500K/Mo AI Automation Business In 69 Mins](https://www.youtube.com/watch?v=z9x1OJUD8-Q)

Ao escalar paid ads (especialmente acima de algumas centenas de milhares/mês), a atribuição fica 'fuzzy' — a pessoa vê um ad, depois um vídeo do YouTube, e o last-click atribui errado. Regra prática: quando você gasta muito mais em paid, 'every other channel is going to benefit' (blend). Nunca julgue ROAS por canal com um só report — olhe os três tipos: first click, last click e 'scientific' (média ponderada de qual traffic source teve mais peso no processo de conversão). Isso muda dramaticamente a resposta de ROAS por canal; tenha um método em que você confia para seguir gastando com certeza. Ferramentas: attribution trackers como Hyros, Katana/Cortana.

**Key Advisory Questions:**
- "Você julga ROAS por canal com um só report?"
- "Ao escalar paid, você contabiliza o lift nos outros canais?"
- "Que attribution tool você usa?"

**Actionable Techniques:**
1. Olhar first click, last click e scientific juntos
2. Assumir que mais paid spend beneficia todos os canais
3. Usar attribution trackers (Hyros, Katana) para os stats micro

**Signature Phrases:**
- "when you spend more here, every other channel is going to benefit"
- "you got first click, you got last click, and you got what's called scientific"
- "It'll dramatically change the answer of what ROAS is per channel"

---

### 80. Cost cap vs auto bidding e o achado do opt-in rate de 1,5%
**Source:** [Watch Me LIVE Fix This $500K/Mo AI Automation Business In 69 Mins](https://www.youtube.com/watch?v=z9x1OJUD8-Q)

Ao auditar o $500K AI business: o call funnel VSL → application → book a call rodava a $330 cost per call com só 40% show rate à primeira call — indicando gente pouco animada (messaging mirando aware audience num mercado que não entende 'agentic'). O gargalo real, porém, estava no topo: um opt-in page com apenas 1,5% de opt-in rate ('artificial inflation' — driving up cost per call à toa). Se subir de 1,5% para 3% (e todo stat seguinte se mantendo) = 2x a eficiência do retorno; de 3% para 6% = 2x de novo. Também levantou perguntas de estrutura de campanha (cost cap vs auto bidding) que o dono nem sabia. Moral: descubra CPMs, link clickthrough rate e opt-in rate ANTES de Chad Ramar o spend.

**Key Advisory Questions:**
- "Sua campanha é cost cap ou auto bidding?"
- "Você conhece CPM, link CTR e opt-in rate on-demand?"
- "Seu low show rate reflete gente pouco animada pela messaging errada?"

**Actionable Techniques:**
1. Descobrir CPM, link clickthrough rate e opt-in rate antes de escalar
2. Priorizar o stat mais alto do funil (opt-in rate) para dobrar
3. Checar se messaging aware/unaware está atraindo gente animada

**Signature Phrases:**
- "you're artificially inflating your own cost per result for no reason"
- "if you got that from 1.5% to 3% and every stat that followed it held the same, twice the efficiency in your return"
- "when people are excited about an offer, the stats reflect it"

---

### 81. Page builder, load time e o 'ClickFunnels look' afetando opt-in rate
**Source:** [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8)

Onde e como a landing page é construída afeta o opt-in rate. GoHighLevel (que clonou o ClickFunnels 1.0) costuma ter page load time lento — a causa nº1 de opt-in rate baixo — e um 'ClickFunnels page look' (fonte, layout padrão) que usuários queimados por bizops associam a baixo status. Movendo o MESMO conteúdo (mesma copy, mesmas imagens) para um builder diferente (bolt.new, hospedando em Vercel pela velocidade de load) e mudando só o formato (opt-in pinado como floating sidebar no desktop), o opt-in rate subiu para 30%+ (e 20%+ para um cliente). Julgamentos de status/confiança são snap-second e subconscientes. Teste a página em redes/dispositivos variados (5G no sinal vermelho, coffee shop, browser sem cache).

**Key Advisory Questions:**
- "Quanto tempo sua página leva para carregar em redes variadas?"
- "Sua página tem o 'ClickFunnels look' que sinaliza baixo status?"
- "Um builder/formato diferente subiria seu opt-in rate?"

**Actionable Techniques:**
1. Testar page load em 5G, coffee shop, browser sem cache
2. Migrar para builder mais rápido (bolt.new) e host de load rápido (Vercel)
3. Mudar formato (opt-in floating sidebar) mantendo copy e imagens
4. Evitar o ClickFunnels/GoHighLevel default look

**Signature Phrases:**
- "You'll find GoHighLevel sucks ass for how long it typically takes and that can impact your conversion rate a lot"
- "load time obviously plays into the overall conversion rate"
- "all human beings make snap second judgments on things"

---

### 82. Liquidate ad spend — drop sell / down sell para os brokies
**Source:** [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY)

Os desqualificados não vão ao pixel, mas ainda podem liquidar spend. Em vez de uma thank you page morta, a broky confirmation page pode virar um down sell que recupera parte do custo de aquisição. Exemplo real: cliente cujos brokies ganham ≤$150k/ano (nunca compram o produto de $15k-$225k) são empurrados a um time de closers novatos que vende um produto de $5.000; gastando $10-15k/dia em ads, o broky funnel liquida ~$30-50k de spend por semana — não fica profitable, mas alivia o ad spend e torna cada qualified sale mais lucrativa. Regra: não coloque muita atenção nisso (é o item de menor ROI da sua lista) — a intenção primária do broky bait continua sendo NEGAR o pixel aos errados.

**Key Advisory Questions:**
- "Você tem uma DQ page morta que poderia liquidar spend?"
- "Seus brokies têm poder de compra para um down sell barato?"
- "Você está gastando atenção demais no broky funnel?"

**Actionable Techniques:**
1. Transformar a broky page num down sell de menor ticket
2. Usar closers novatos/em treino no broky funnel
3. Manter o broky bait como prioridade de negar o pixel, não de lucro

**Signature Phrases:**
- "this could become a down sell where you use the brokies to liquidate the ad spend of your funnel"
- "it alleviates the ad spend and makes the people who are qualified that much more profitable per sale"
- "all it's intending to do is liquidate spend"

---

### 83. Estrutura de campanha preferida na era Andromeda (cold + warm, três ad sets)
**Core Framework:** Cold Campaign / Warm Campaign (broad + interest stack + lookalike stack)
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Jeremy roda duas campanhas: uma cold e uma warm. Dentro da cold campaign ele monta três ad sets: broad (só restrição de idade e área geográfica, 'let it rip'), interest stack (empilha 'a fuckload of different interests, demographic traits, behavior traits' num único ad set) e lookalike stack (não usar se estiver em special ad category). A warm campaign usa um warm audience stack de toda interação social. Pra eficiência, cria os ~25-30 ads num único ad set primeiro, depois duplica o broad duas vezes e monta interest stack e lookalike stack. Todos os ad sets carregam os mesmos ads, mesmas 5 headlines e 5 pieces of body copy via dynamic copy.

**Key Advisory Questions:**
- "Você separou cold e warm em campanhas distintas?"
- "Está usando broad, interest stack e lookalike stack como seus três ad sets cold?"

**Actionable Techniques:**
1. Criar 1 ad set, montar todos os ads dentro dele, depois duplicar para os outros ad sets
2. Usar dynamic copy com 5 headlines e 5 body copies generalistas em vez de copy única por ad
3. Pular lookalike stack se estiver sob special ad category

**Signature Phrases:**
- "We typically have a cold campaign and we have a warm campaign"
- "broad generally means just a restriction of age and a restriction of like a geographic area. Other than that, we let it rip"
- "we just take a fuckload of different interests, demographic traits, behavior traits, whatever is available to us really, and we throw them all inside of one big old ad set"

---

### 84. Andromeda exige 25-30 ads com messaging diversificada; só 1-3 distribuem
**Core Framework:** Diversified Messaging (25-30 unique ads)
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Andromeda requer alto volume de creative bem diversificado pra fazer seu trabalho. Jeremy lança com 25 a 30 unique ads — não é trocar os primeiros 3 segundos do hook e manter o mesmo body, e sim '25 to 30 completely different reasons that somebody should buy'. O que Andromeda tecnicamente pede são três coisas (do newsroom da Meta): diversified messaging, diversified themes e diversified visuals — mas nos testes dele só a diferença de messaging importa de fato. Ao publicar, tipicamente só 1 a 3 ads pegam distribuição; os outros 22-29 gastam 'a couple cents'. Isso é bom, não ruim: os que não pegam reach não são bad ads, o Andromeda só 'latches on' rápido (dentro de dezenas/centenas de impressões) nos melhores.

**Key Advisory Questions:**
- "Você tem 25-30 ads com mensagens genuinamente diferentes ou só variações de hook?"
- "Está tratando os ads sem distribuição como ruins sem motivo?"

**Actionable Techniques:**
1. Filmar 25-30 ads com razões de compra distintas
2. Priorizar diferença de messaging acima de themes/visuals
3. Não demonizar ads que gastaram poucos centavos — foram só preteridos pelo algoritmo

**Signature Phrases:**
- "Gone are the days where you just do the things that are efficient for you"
- "25 to 30 completely different reasons that somebody should buy"
- "generally about one to three of these ads will actually get distribution"
- "the ones that don't get reach, they aren't bad, okay? Don't demonize them"

---

### 85. Como retestar ads que não distribuíram (duplicar ad set e rodízio de 3 ciclos)
**Core Framework:** Distribution Re-Test (regra das 3 tentativas)
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Quando 1-3 ads pegam todo o reach, você duplica o ad set, remove os 1-3 que já distribuíram e coloca 1-3 novos no lugar pra dar um equal distribution test de novo (de preferência dentro da mesma campanha). Depois de cerca de três tentativas em que um ad continua sem distribuir, aí sim troca por creative novo. O novo failure metric não é custo alto — é 'it just perpetually doesn't get distribution'. Não significa que a linha de messaging era ruim.

**Key Advisory Questions:**
- "Você duplicou o ad set pra retestar os ads que não pegaram reach?"
- "Um ad falhou em distribuir 3 ciclos seguidos?"

**Actionable Techniques:**
1. Duplicar ad set, remover os vencedores, inserir novos candidatos e republicar
2. Usar 'não distribuiu 3x' como critério de descarte, não custo por resultado

**Signature Phrases:**
- "put in a new one to three to replace the 1:3 that already got reach"
- "Usually after three times of us attempting to relaunch an ad set"
- "that becomes kind of the new failure metric that you want to look for is it just perpetually doesn't get distribution"

---

### 86. Foundational campaigns e escalar sem tocar no vencedor
**Core Framework:** Foundational Campaigns
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Assim que 1-3 ads começam a trazer o custo certo e as pessoas certas, você converte aquele ad set de 'test budget' pra scaling ad set e não toca mais nele — só escala até bater o ceiling (o ponto onde gastar além começa a matar a margem e trazer 'wrong types of people'). O objetivo é acumular vários ad sets que você está escalando e mantendo perto do teto — isso é o que Jeremy chama de foundational campaigns. NÃO puxar os winners pra dentro de um 'winner ad set' novo — 'that's insane to do'. Ad fatigue moderno é muito mais longo, então não é preciso relançar na mesma frequência.

**Key Advisory Questions:**
- "Você está deixando os vencedores em paz e apenas escalando?"
- "Já mapeou o ceiling de gasto de cada ad set?"

**Actionable Techniques:**
1. Converter ad set de teste para scaling assim que aparecerem os 1-3 vencedores
2. Acumular múltiplos ad sets escaláveis (foundational campaigns) mantidos perto do teto
3. Nunca extrair winners para um winner ad set separado

**Signature Phrases:**
- "Soon as something starts to work on an adset with this level of how it's set up with Andromeda, we don't touch it. We just start scaling it"
- "a lot of people, they have this like old school way of running ads where they'll pull the winners out of an ad set and throw them into their own new ad set... don't do that"
- "Your goal with all these adets is to accumulate as many of these adets that you're scaling"

---

### 87. Analogia dos poços/campos de petróleo: variar messaging em vez de exaurir um pocket
**Core Framework:** Well / Oil Field Messaging Analogy
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Cada linha de messaging explora um pocket audience — uns grandes, uns pequenos — como bolsões de água/petróleo debaixo de um terreno. Se você filma mais ads com a MESMA mensagem vencedora, está só cravando mais poços no mesmo bolsão, esgotando a audiência mais rápido e aumentando a chance de bater o ceiling ou secar. O certo é continuar explorando NOVAS mensagens pra achar os larger pockets. Quando um messaging para de funcionar, reduza o spend um pouco e veja se replenisha (como aquífero alimentado por nascente); se não, é petróleo não-renovável — abandone essa mensagem e traga nova. Alternativa: manter a mesma mensagem e trocar o funnel também gera diferença brutal.

**Key Advisory Questions:**
- "Sua mensagem parou de funcionar — é bolsão finito (petróleo) ou renovável (aquífero)?"
- "Você está variando messaging ou se enfiando num echo chamber de uma única mensagem?"

**Actionable Techniques:**
1. Testar continuamente novas mensagens em vez de replicar a vencedora
2. Ao ver a mensagem enfraquecer, reduzir spend e ver se replenisha antes de abandonar
3. Considerar trocar o funnel mantendo a mesma mensagem para reabrir o pocket

**Signature Phrases:**
- "all I'm really doing is is I'm just putting more wells into the same pocket audience"
- "What you really want to consistently try to find are those larger pockets"
- "oil is technically a nonrenewable resource"
- "Messaging controls targeting nowadays"

---

### 88. Page relevancy: a landing page deve papagaiar o messaging do ad nº 1 (URL única por ad set)
**Core Framework:** Page Relevancy (URL única por ad set)
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Pro tip: como só 1-3 ads distribuem e eles têm um messaging específico, a página de destino tem que ser contextual ao messaging do ad número um. Se a página é ambígua/broad ou fala de outro messaging que não distribuiu, você deixa dinheiro na mesa. Solução técnica: cada ad set tem uma URL única (mesmo domínio, forward slash diferente); quando os 1-3 ads daquele ad set pegam reach, você entra no funnel builder e atualiza aquela página específica pra refletir o messaging vencedor. 20 ad sets = 20 URL paths = 20 conjuntos de messaging de funnel. Jeremy chama isso de uma best practice antiga do Google Adwords: 'page relevancy'.

**Key Advisory Questions:**
- "Sua landing page repete o messaging exato do ad que está distribuindo?"
- "Cada ad set tem uma URL própria para você editar o funnel isoladamente?"

**Actionable Techniques:**
1. Dar uma URL única (mesma domain, path diferente) para cada ad set
2. Atualizar a página vencedora para papagaiar o messaging do ad nº 1
3. Manter N ad sets = N URL paths = N conjuntos de messaging

**Signature Phrases:**
- "Whatever they actually clicked through to this page should ideally be contextual to the messaging of the number one ad"
- "If the page doesn't parrot whatever the messaging is from the ad... you could be making a lot more money"
- "This a Google Adwords best practice for ever. It's called page relevancy"

---

### 89. Learning phase e pixel conditioning ganharam peso sob Andromeda
**Source:** [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA)

Pixel conditioning e learning phase andam de mãos dadas e importam significativamente mais agora — a campanha 'rips' quando sai do learning phase. As pessoas que reportam de volta pra results column são as que o algoritmo vai enviesar a favor a seguir. Se um messaging atrai as pessoas certas mas elas não reportam a alta taxa (match score baixo no Events Manager, pouco dado via Conversion API, tracking quebrado), conserte isso. Para sair do learning phase mais rápido: gaste o suficiente OU mande dado de volta mais cedo. Dá pra ter campanha lucrativa em learning limited, mas o objetivo é sair.

**Key Advisory Questions:**
- "Sua campanha está saindo do learning phase?"
- "Seu match score, Conversion API e tracking estão sólidos para o pixel receber dado de qualidade?"

**Actionable Techniques:**
1. Gastar o suficiente ou enviar dado mais cedo para sair do learning phase
2. Corrigir match score e Conversion API para reportar as pessoas certas à results column

**Signature Phrases:**
- "We've actually found a pretty significant uptick in how much the learning phase matters right now"
- "The people that report back to that results column are going to be people that the algorithm biases towards next"
- "you got to either spend enough to get out of the learning phase faster or you got to send enough data back sooner"

---

### 90. Standard event vs custom conversion: otimizar pelo evento mais fundo do funil
**Core Framework:** Standard Event vs Custom Conversion
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

Um sinal claro de marketer ruim é o que ele otimiza. Otimizar por um standard event alto no funil (submit application) traz submissões, não o que o negócio quer (qualified booked calls). Custom conversion é limitado aos dados que só o SEU negócio contribui; standard events (purchase, add to cart, initiate checkout, submit application, schedule, lead, etc.) são condicionados por TODO anunciante da plataforma — muito mais dado de treino. No case real, o marketer ruim otimizava por custom conversion ligada a submit application e mandava de volta aplicantes qualificados E desqualificados; resultado: $76 cost per application. Jeremy trocou pra otimizar pelo standard event mais fundo (schedule) mandando só qualified applicants que agendaram: $56 por qualified scheduled call — mais barato e mais qualificado.

**Key Advisory Questions:**
- "Você está otimizando por submit application ou por schedule (evento mais fundo)?"
- "É custom conversion alta no funil ou standard event de qualidade?"

**Actionable Techniques:**
1. Otimizar pelo standard event mais profundo (schedule) em vez de submit application
2. Escolher standard event pra herdar o dado condicionado de todos os anunciantes
3. Só reportar de volta qualified applicants que efetivamente agendaram

**Signature Phrases:**
- "when you optimize around a higher funnel standard event it's not good cuz you're not getting what you actually want"
- "a custom conversion is limited to the data that your business accumulates and contributes to that event"
- "my cost per qualified scheduled call in the first month of me being on that account was $56 and some change"

---

### 91. Pixel conditioning: só qualificados hitam o pixel; DQ page não pixelada
**Core Framework:** Pixel Conditioning (thank you page bifurcada)
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

O que você alimenta na results column é o que a AI do ad platform vai buscar em extremo. O marketer ruim mandava aplicantes qualificados E desqualificados pro pixel — então o algoritmo ia atrás de mais gente qualificada e desqualificada que nem agendava. Correção de Jeremy: criar logic na aplicação que manda qualificados pra uma thank you page (pixelada) e desqualificados pra outra thank you page que NÃO é pixelada. Setters ainda atendem os menos qualificados, mas esses nunca veem o pixel. 'We only wanted the qualified folks to be hitting that pixel.'

**Key Advisory Questions:**
- "Sua aplicação tem logic separando qualificado de desqualificado por thank you page?"
- "O pixel só está sendo alimentado com gente qualificada?"

**Actionable Techniques:**
1. Criar duas thank you pages: qualificado (com pixel) e DQ (sem pixel)
2. Deixar setters atenderem desqualificados sem que esses toquem o pixel

**Signature Phrases:**
- "whatever you feed that pixel that hits that results column... the algorithm is going to bias heavily in an extreme way towards the type of people that you feed it"
- "we wanted the unqualified people to have their own version of a thank you page that would not get pixeled"
- "We do not want the unqualified people we only wanted the qualified folks to be hitting that pixel"

---

### 92. Machine learning e account simplification: relançar a CAMPANHA, não empilhar ad sets
**Core Framework:** Account Simplification
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

Machine learning performa melhor e por mais tempo com menos complexidade. Marketer ruim, quando um ad set morre, duplica pra outro, e outro, chegando a absurdos como '2017 ad sets' com static ads (não dynamic creative). Isso viola frontalmente as best practices de qualquer plataforma. Quando bate ad fatigue (plateau + retornos negativos), o certo NÃO é relançar mais ad sets nem trocar creative no mesmo ad set — isso complica o modelo. O certo é relançar a campanha, porque relançar a campanha reinicia o machine learning model. Account simplification é a best practice nº 1: 1-3 ad sets no máximo, dynamic creative ligado.

**Key Advisory Questions:**
- "Sua conta tem dezenas/centenas de ad sets empilhados?"
- "Ao bater ad fatigue você relança a campanha ou só dup mais ad sets?"

**Actionable Techniques:**
1. Manter 1-3 ad sets por campanha e dynamic creative ligado
2. Ao bater ad fatigue, relançar a campanha inteira (reset do ML model), não empilhar ad sets
3. Nunca trocar creative dentro do mesmo ad set para 'salvar' o modelo

**Signature Phrases:**
- "machine learning performs better and for longer durations of Time When there's less complexity"
- "what we do instead is we relaunch the campaign because the campaign relaunches the machine learning model"
- "account simplification is not this... maybe you have like one to two different ad sets at most maybe three"

---

### 93. Performance 5 / Power 5 e Dynamic Creative (52.000 data points por usuário)
**Core Framework:** Performance 5 / Power 5
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

O Performance 5 (Meta, best practices desde set/2022, escrito pelos algorithm engineers e não pelos reps) lista: account simplification (nº 1), UGC/creators for direct response, creative diversification, Conversion API + business results validation, dynamic ads. A versão anterior era o Power 5 (Auto Advanced Matching, account simplification, CBO/campaign budget optimization, automatic placements, dynamic ads). Jeremy defende dynamic creative por causa do toggle 'optimize creative for each person': o Facebook tem ~52.000 data points por usuário atualizados em tempo real — você não sabe 52.000 coisas nem sobre você mesmo, então não force spend em creatives que VOCÊ acha que funcionam. Um creative com pouca distribuição pode ser exatamente o que converte aquele usuário específico. Também: subir formatos variados (square, 9x16 story, landscape) e sempre placements manuais com Audience Network desmarcado.

**Key Advisory Questions:**
- "Você está usando dynamic creative com 'optimize creative for each person'?"
- "Está subindo múltiplos formatos e usando placements manuais sem Audience Network?"

**Actionable Techniques:**
1. Ligar dynamic creative / flexible ads e deixar a Meta escolher por usuário
2. Subir square, 9x16 story e landscape no mesmo dynamic ad
3. Usar creators/UGC com autoridade no nicho, não gente aleatória
4. Selecionar manual placements e desmarcar Audience Network

**Signature Phrases:**
- "these are written by the algorithm Engineers"
- "there's 52,000 data points per user that they've accumulated on those people per user"
- "you don't know 52,000 things about yourself yet"
- "their version of ugc is not just grabbing random people it's grabbing people with authority in the niche"

---

### 94. Separar pixel e URL de warm e cold para evitar stat-padding e pixel sujo
**Core Framework:** Warm/Cold Pixel & URL Separation
**Source:** [Watch Me LIVE Scale This $250K/Mo Marketing Agency In 59 Mins](https://www.youtube.com/watch?v=QTOHLhShL9c)

Warm audiences inflam (stat pad) as métricas; quando você escala e esgota a warm, os stats cold reais aparecem piores e o dono entra em pânico ('my close rate's getting worse, all my closers something happening') quando na verdade o stat só se revelou. Solução: separar as duas em campanhas/URLs distintas com application embeds e scheduler embeds próprios pra rastrear analytics por tipo de audiência. Rode a warm em spend menor, e teste a cold em cold broad, interest stack, lookalike stack. Além disso: mantenha um pixel compartilhado nos dois funnels que você otimiza rotineiramente, E um pixel adicional exclusivo da página cold, condicionado só por quem vem do cold — assim, se o pixel principal for sujado por junk traffic (ex.: um organic lift viral que floda o retargeting e 'muddies up the pixel'), você pivota pro pixel cold limpo. Pro tip: de-indexar a versão cold do funnel dos search engines.

**Key Advisory Questions:**
- "Suas métricas estão infladas por warm audience mascarando o cold real?"
- "Você tem um pixel cold limpo de reserva caso o principal seja sujado por tráfego viral?"

**Actionable Techniques:**
1. Separar warm e cold em URLs distintas com embeds próprios de application e scheduler
2. Rodar warm com spend menor; testar cold broad / interest stack / lookalike stack
3. Manter um pixel cold exclusivo e limpo como fallback
4. De-indexar a versão cold do funnel dos motores de busca

**Signature Phrases:**
- "usually warm will obviously stat pad a bit"
- "the stat is just finally revealing itself for what it's actually been this entire time with cold"
- "then the pixel gets flooded with junk"
- "it can take the bullwhip cycle of that... months to solve for the junk pixel getting off the pixel"

---

### 95. Data hierarchy / bottleneck analysis e benchmarks do VSL call funnel
**Core Framework:** Data Hierarchy / Bottleneck Analysis
**Source:** [Watch Me LIVE Scale This $250K/Mo Marketing Agency In 59 Mins](https://www.youtube.com/watch?v=QTOHLhShL9c)

Jeremy diagnostica funnel por uma data hierarchy: começa por ROAS e cash collected per booked call; se os stats doem, faz um bottleneck analysis maior olhando os stats superiores (CPM, link CTR, conversion rate, application-to-schedule rate, show rate, close rate). Benchmarks citados no case: CPM de $76 é 'rather normal'; link CTR de 1.4% ok (lead magnet mira 2%+); conversion rate de clicks pra qualified scheduled calls deve ficar em 3-5% (o cliente estava em 2.3%, contraído); application-to-schedule ~80% (16% de drop é média entre Typeform+Calendly integrados; 20% separados é aceitável); show rate 71% é bom; close rate num VSL call funnel: 15% tolerável dependendo do AOV, 20%+ é o alvo, 24.5% é ótimo. Para achar leverage: identifique o stat mais fácil de dobrar. E cuidado com stats inflados por challenge funnel (que 'aquece' a pessoa) e por warm mix — pode ser 'a facade'.

**Key Advisory Questions:**
- "Qual stat do seu funnel é o mais fácil de dobrar (o ponto de maior leverage)?"
- "Seus stats estão inflados por warm mix ou por um challenge funnel recente?"

**Actionable Techniques:**
1. Diagnosticar do topo (ROAS/cash per call) e descer para CPM, CTR, conversion, show, close
2. Comparar contra benchmarks: conversion 3-5%, close rate 20%+, app-to-schedule ~80%
3. Isolar o stat mais barato de dobrar e concentrar teste nele
4. Descontar inflação de challenge funnels e warm mix antes de decidir escalar

**Signature Phrases:**
- "We call it the data hierarchy"
- "this is a facade, like these current sets of stats here"
- "you're somewhere in like the 3 to 5% range"
- "20% or plus is usually where we're like, all right, on a VSL call funnel"

---

### 96. Typeform + Calendly integrados para matar o 50% drop-off application→scheduler
**Core Framework:** Typeform + Calendly (redução de drop-off)
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

Quando a aplicação tem uma scheduler page separada, o drop-off entre quem qualifica/aplica e quem agenda é dramático — cerca de 50% na média. Por isso Jeremy defende integrar Typeform com Calendly (não é afiliado deles) pra eliminar esse drop. No case do marketer ruim, se tivessem integrado, o cost per qualified booked call teria caído de $56 pra ~$27 — literalmente metade. Já no case do Peter (separados), o application-to-schedule ficou em ~80% (20% drop, só 4% pior que os 16% médios de integrados), então ali o gargalo não era o scheduler e sim a própria página/messaging.

**Key Advisory Questions:**
- "Sua application e scheduler estão integradas ou em páginas separadas?"
- "Qual seu application-to-schedule rate hoje?"

**Actionable Techniques:**
1. Integrar Typeform + Calendly para cortar o ~50% drop-off application→schedule
2. Medir application-to-schedule rate para saber se o gargalo é scheduler ou messaging da página

**Signature Phrases:**
- "when you allow an application to have a separated scheduler page you get a pretty dramatic drop off"
- "that's why we love Typeform"
- "I would have been getting about $27 cost per qualifi booked calls had I had typ form and cly integrated together"

---

### 97. Replicar o organic sales process via paid ads (não fazer direct response puro)
**Core Framework:** Replicate the Organic Sales Process
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Ao transitar de organic-only pra paid, o maior erro é escolher o conversion mechanism errado e partir pro direct response puro. Regra: role over o que já funciona no organic — se você faz DMs, rode DM ads; se webinars, rode webinars pagos; não introduza um call funnel ou challenge funnel do nada. E principalmente: replique o organic sales process, porque no organic há uma quantidade DESCONHECIDA de content consumption que faz a pessoa comprar. 'The right information leads to action. The wrong information or no information leads to inaction.' A ilusão do paid é achar que o consumo todo acontece no front end e a pessoa chega pronta — na verdade, no front end a pessoa está em scanner mode e a maior parte do consumo de alta intenção acontece no back end.

**Key Advisory Questions:**
- "Qual conversion mechanism já funciona no seu organic e você está replicando exatamente ele?"
- "Você está reproduzindo o content consumption do organic ou indo direto pra direct response?"

**Actionable Techniques:**
1. Rolar over o mecanismo que já converte (DM ads se DMs, webinar pago se webinars)
2. Usar content ad strategies para replicar o consumo de conteúdo do organic
3. Não introduzir call/challenge funnel se não é o que converte organicamente

**Signature Phrases:**
- "whatever's working organically is what you want to replicate with paid ads first"
- "you have to replicate the organic sales process via paid ads"
- "the right information leads to action. The wrong information or no information leads to inaction"
- "on the front end, people are in what we call scanner mode"

---

### 98. Construção de warm audiences (180d web, 365d social, video views mais frias)
**Core Framework:** Warm Audience Stack
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Warm audience é o ponto de partida ideal na transição organic→paid porque tem familiarity bias e é mais forgiving. Componentes: 180 dias de web traffic (precisa do pixel no site — que acumula mesmo sem rodar ads); 365 dias de social interaction (DMs, saved posts, profile visits, post interaction, followers/likers, cliques em botões dos ads) em Facebook, Instagram, TikTok, YouTube, LinkedIn; customer lists (email/phone) sem limite de tempo; e video views (3s, 10s, e percentuais 25/50/75/95/100% acima de 15s). Pro tip crítico: video viewers são mais frios que o resto do warm — se lançar com a lista warm inteira, considere remover video viewers a menos que use thresholds altos; retarget short form com thresholds altos e long form com thresholds baixos. Limitação: você só escala em warm se ela for enorme, e ela seca (cai 1 dia a cada 366) se você não repõe com atividade organic; e só é retargetável no canal onde sua audiência realmente está.

**Key Advisory Questions:**
- "Seu pixel já está no site acumulando os 180 dias de web traffic?"
- "Sua warm audience é grande o suficiente pra escalar, e você a repõe com organic?"

**Actionable Techniques:**
1. Montar warm stack: 180d web + 365d social interaction + customer lists + video views
2. Remover video viewers (ou usar thresholds altos) por serem mais frios
3. Retargetar short form com view threshold alto e long form com threshold baixo
4. Escolher o ad channel onde sua audiência é de fato retargetável

**Signature Phrases:**
- "they're a little more forgiving since they have some familiarity bias with you"
- "pretty much everything above this red line is a literal warm audience. Video views can be a little colder"
- "You will not be able to scale into your warm audiences unless your warm audiences are huge"

---

### 99. Portfólio de content ad strategies (Venus Fly Trap, Hammer Them, content cycle bins, forester, harvester, tornado)
**Core Framework:** Venus Fly Trap / Forester / Harvester / Tornado / Content Cycle Bins
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Jeremy tem várias content ad strategies para replicar o consumo de conteúdo do organic. Venus Fly Trap (e a 2.0): lidera com uma sequência de conteúdo e DEPOIS bate com direct response — melhor quando a pessoa NÃO conhece o que você vende (ex.: supplements como methylene blue/NAD, onde conteúdo cria awareness antes do DR). Quando o produto já está na cabeça do público, pule o conteúdo-antes e faça direct response, seguido de conteúdo. Estratégias de conteúdo-DEPOIS: Hammer Them, reverse fly trap, content cycle bins. Forester é outra content ad strategy poderosa; harvester é para scale/mass market (multi-stage content cycle bins, huge cold audiences); tornado é como o forester e contém o Hammer Them dentro. Content cycle bins são conjuntos de conteúdo colocados em estágios do remarketing pra manter conteúdo na frente da pessoa (sem alvo de frequência).

**Key Advisory Questions:**
- "Seu público já conhece o que você vende (DR primeiro) ou não (conteúdo primeiro / Venus Fly Trap)?"
- "Você está usando content cycle bins para manter conteúdo em cada estágio do remarketing?"

**Actionable Techniques:**
1. Venus Fly Trap (conteúdo→DR) para ofertas de baixa awareness
2. DR→conteúdo (Hammer Them, reverse fly trap) para ofertas de alta awareness
3. Harvester (mass market cold) e tornado/forester para scale
4. Content cycle bins para manter conteúdo por estágio do funil sem meta de frequência

**Signature Phrases:**
- "The very first ad strategy I ever came up with, it was called the Venus Fly Trap"
- "the Venus Fly Trap specifically is best when you're typically doing something that people do not know about"
- "things that are already in people's head don't typically need framing content to hit them first before seeing direct response ads"
- "the harvester. It involves multi-stage content cycle bins, huge cold audience types"

---

### 100. Hammer Them strategy (remarketing de conteúdo com frequency target ao longo do sales cycle)
**Core Framework:** Hammer Them Strategy
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

A Hammer Them campaign roda no momento em que a pessoa entra no sales cycle (ex.: dá um DM) e fica ligada pela duração inteira do sales cycle, empurrando muito conteúdo na frente do lead num time frame apertado — tem um frequency target, diferente do content cycle bin (que só quer manter conteúdo presente, sem alvo de frequência). Em escala, quebre em buckets por estágio: quem acabou de dar DM (falando com setter) precisa de awareness content — autoridades que fazem negócio com você, resultados, buying motives, urgência; quem chegou na closing call precisa de conteúdo que trata o que vai surgir na call — making sense of the money, finance/funding video, envolver o parceiro/spouse, backstory do negócio. 'People don't opt out of watching content' — por isso ela cria familiarity bias forte e influencia trust/velocidade de compra. No case do marketer, aplicar Hammer Them fez o Josh e o time relatarem que as pessoas apareciam muito mais qualificadas e 'further along in the sales process'.

**Key Advisory Questions:**
- "Você tem Hammer Them cobrindo toda a duração do sales cycle?"
- "Em escala, você segmentou o conteúdo por estágio (setter vs closing call)?"

**Actionable Techniques:**
1. Ligar Hammer Them assim que o lead entra e manter por todo o sales cycle
2. Definir frequency target para saturar conteúdo em janela curta
3. Segmentar buckets: awareness content pra topo, conteúdo de objeção/finance pra closing call

**Signature Phrases:**
- "the moment that occurs is we are going to run the Hammer Them campaign"
- "a Hammer Them campaign that has a frequency target"
- "People don't opt out of watching content"
- "people are showing up a lot more qualified a lot better frame they appear further along in the sales process"

---

### 101. Backend selling systems: os 4 pilares que dão ~17% de lift médio no show rate
**Core Framework:** Backend Selling Systems (4 pilares)
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Backend selling systems têm 4 componentes: (1) Confirmation page best practices — breakout videos, cada um um Q&A de 1-5 min sobre algo que você quer que a pessoa saiba (algumas páginas têm até 19 vídeos), montados a partir do que os salespeople reclamam ou do que as pessoas não sabem; (2) Hammer Them campaigns; (3) value dense emails — pegam o conteúdo dos breakout videos e viram email; pode mandar até 6/dia (começar com 2-4, monitorar open rate, adicionar mais enquanto o open rate se mantém, recuar quando cai) e devem ser coisas que o comprador REALMENTE quer saber, não lembretes chatos; (4) SDR best practices — outreach manual de setters/closers com sales/trust assets antes da call. O lift médio no show rate desses sistemas é ~17%, com o topo em 30-32%; dois caras implementando só a confirmation page viram lifts de 30% e 32%. A lógica: no front end a pessoa está em scanner mode e o consumo de alta intenção acontece no back end (por isso 'backend selling systems').

**Key Advisory Questions:**
- "Sua confirmation page tem breakout videos feitos sob medida (não YouTube embeds)?"
- "Seus emails são value dense ou só lembretes de 'apareça na call'?"

**Actionable Techniques:**
1. Montar breakout videos de 1-5 min de Q&A na confirmation page a partir das dores dos salespeople
2. Escalar value dense emails até 6/dia monitorando open rate
3. Adicionar Hammer Them e SDR outreach manual como pilares 2 e 4
4. Escrever emails com o que o comprador quer saber, não lembretes genéricos

**Signature Phrases:**
- "We'll typically put these things, we call them breakout videos"
- "the average lift in show rate... on all these backend selling systems specifically is about 17%"
- "two guys implemented... only the confirmation page, and they saw 32% and a 30% lift in their show rate"
- "most of the real consumption... happens on the back end"

---

### 102. Selfie video do iPhone: o maior alavancador de show rate (double-digit lift)
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Entre as SDR best practices, mandar um selfie video manual de um iPhone antes da call é o tático que mais aumenta show rate — acima de quase qualquer outra coisa. Quando automatizado (ex.: 'blue text' services que integram no GoHighLevel, ou Loom links de número de CRM que aparecem verdes e não-clicáveis), a resposta despenca porque a pessoa percebe a diferença entre esforço real e automação. No case, um sales team mandou Loom de CRM e não teve efeito; assim que trocaram por selfie video do iPhone, o show rate subiu 20% overnight. Jeremy diz que endossaria os automáticos na hora se um dia superassem o iPhone — mas 'time and time again' o manual do iPhone tem double-digit impact.

**Key Advisory Questions:**
- "Seus setters/closers mandam selfie video de iPhone antes da call?"
- "Você está automatizando o outreach e matando o show rate?"

**Actionable Techniques:**
1. Mandar selfie video manual do iPhone antes da call (não Loom/CRM/blue text)
2. Munir o closer com doc de sales/trust assets organizados para enviar junto

**Signature Phrases:**
- "the manual stuff that they do when sent from an iPhone specifically is interpreted as, okay, this person like really just spent the time to do this"
- "their show rate went up 20 percent overnight"
- "when those things exceed the impact on show rate that sending a text from an iPhone does... I will absolutely and immediately start endorsing them"

---

### 103. Ads são gambling sofisticado: entre no cassino com budget e horizonte definidos
**Core Framework:** Ads Are Gambling
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

'Ads are gambling... just sophisticated gambling with better odds.' Regras do cassino: não tem choro; entre com um budget definido e um time frame de sobrevivência. Quem transita de organic pra paid morre rápido porque não define gambling budget nem horizonte e não tem a expectativa certa. O que DERRUBA suas chances: (1) não ter gambling budget; (2) contratar donkeys que se passam por experts. O que AUMENTA: financial modeling com worst-case statistics e expectativas claras. Você precisa aguentar MAIS budget e por MAIS tempo do que está disposto — case do webinar: $25k por webinar semanal = $100k+/mês; break-even, perde, $129k, break-even, um mês de férias, e só no 3º mês começa a lucrar — 3 meses e $300k em ad spend só. Não seja tão agressivo se a matemática não exigir: funis não-webinar podem rodar em $25-40k/mês com feedback mais frequente (uma sales call/dia = ~30 ciclos de melhoria/mês vs 4 de webinar semanal).

**Key Advisory Questions:**
- "Você definiu um gambling budget e um horizonte de sobrevivência antes de começar?"
- "Seu marketer financial-modela com worst-case statistics?"

**Actionable Techniques:**
1. Definir budget e time frame fixos como um gambling budget puxado da receita organic
2. Exigir financial modeling com estatísticas de pior caso antes de gastar
3. Escolher funil menos agressivo (não-webinar) para ter mais ciclos de feedback por mês

**Signature Phrases:**
- "Ads are gambling... It's just sophisticated gambling with better odds"
- "there's no crying in the casino"
- "You have to be there for a lot more budget than you're likely willing to spend and for a longer duration of time"
- "if they don't do financial modeling... You're working with a donkey"

---

### 104. Cold audiences são a escala de verdade — rule set totalmente diferente
**Source:** [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw)

Warm é o ponto de partida, mas cold audiences são o objetivo final e onde está 'the real money' e 'the true scale' — você pode gastar 'damn near indefinitely'. Cold não tem familiarity bias nenhum ('these people don't give a fuck about you one bit'), então você precisa implementar TODAS as coisas do backend selling system pra funcionar — a menos que tenha uma oferta super quente e um large in-market demographic. É um skill set e um jogo completamente diferentes do warm e do organic, com regras próprias que exigem dedicação pra dominar. Alguns tipos de cold exigem que você mude a abordagem conforme escala, mas ainda são audiências gigantes comparadas à warm.

**Key Advisory Questions:**
- "Você já dominou warm antes de tentar escalar em cold?"
- "Implementou todos os backend selling systems necessários para cold funcionar?"

**Actionable Techniques:**
1. Começar por warm e migrar para cold como objetivo de escala
2. Rodar backend selling systems completos para compensar a ausência de familiarity bias no cold
3. Ajustar a abordagem conforme escala em certos tipos de cold audience

**Signature Phrases:**
- "Cold audiences are just always there"
- "This is where the real money is. This is typically where you get paid the most"
- "they're no familiarity bias at all... These people don't give a fuck about you one bit"
- "It's completely different skill set. It's completely different game"

---

### 105. Meta Employment Special Ad Category para ads de recrutamento de closers
**Core Framework:** Employment Special Ad Category
**Source:** [Recruit Top Closers](https://jeremyhaynes.com/)

Ao rodar ads pra recrutar closers/setters, selecionar a Special Ad Category 'Employment' é obrigatório (exigência legal), e ela aplica restrições de employment law: você não pode targetar por gender, race, age nem certos traços demográficos/comportamentais. O que ela NÃO desabilita: interest-based targeting (a alavanca primária), conversion optimization e direct response best practices. Objetivo de campanha: Conversions. Aplique os mesmos princípios de pixel conditioning — mande de volta pra results column só os right types of people (qualified applicants) pra a AI ir atrás de mais deles. Budget de recruiting é barato: $50-$200/dia por 1-2 semanas enche o pipeline (fração do custo de placement agency, tipicamente 1/4 a 1/3).

**Key Advisory Questions:**
- "Você selecionou a Employment special ad category na campanha de recrutamento?"
- "Está mandando de volta só qualified applicants para condicionar o pixel?"

**Actionable Techniques:**
1. Configurar objetivo Conversions + Employment special ad category
2. Usar interest-based targeting (única alavanca sob a categoria)
3. Rodar $50-200/dia por 1-2 semanas para encher o pipeline de candidatos
4. Aplicar pixel conditioning enviando só qualified applicants à results column

**Signature Phrases:**
- "Metas employment special ad category is required, not optional"
- "What it does NOT disable: Interest-based targeting still works"
- "If you exclusively send back the right types of people to the events that hit that results column, the AI behind the ads manager will optimize for more of them"

---

### 106. Interest-based targeting como honeypot: mirar onde seus closers ideais 'hang out'
**Core Framework:** Interest Honeypot Targeting
**Source:** [Recruit Top Closers](https://jeremyhaynes.com/)

Sob a Employment category, interest-based targeting é a alavanca primária e dá mais controle sobre a qualidade do candidato do que broad. A tática: pensar ONDE seus closers ideais estão e o que os interessa — fitness, personal development, entrepreneurship, sales training, interesses específicos do setor — e usar isso como sinal de targeting. Exemplo: Brandon (membro do inner circle, million-a-month) disse que alguns dos melhores closers que já recrutou vêm de uma academia local de MMA — disciplina, competitividade, resiliência. Ele replica isso em escala nacional (Austrália) targetando no Ads Manager quem tem interesse nessa categoria de fitness. É o conceito de achar o 'honeypot' de traços certos e reproduzi-lo via ad targeting.

**Key Advisory Questions:**
- "Onde, offline, estão os closers com os traços que você quer?"
- "Que interesses (fitness/MMA, personal development, sales training) sinalizam esses traços?"

**Actionable Techniques:**
1. Mapear o honeypot offline dos closers ideais e traduzir em interesses no Ads Manager
2. Targetar interesses correlacionados a disciplina/competitividade (ex.: MMA, fitness)
3. Preferir interest-based a broad quando quer controlar qualidade do candidato

**Signature Phrases:**
- "some of his favorite closers hes literally ever recruited are people at a local MMA gym"
- "thats his favorite honeypot for recruiting"
- "Think about WHERE your ideal closers hang out and what theyre interested in"

---

### 107. Múltiplas variações de ad de recrutamento (selfie-style) na era Andromeda
**Source:** [Recruit Top Closers](https://jeremyhaynes.com/)

Não rode um único ad de recrutamento — crie 3-5 variações com hooks, ângulos e níveis de energia diferentes. Na era do Andromeda (algoritmo lançado em jul/2024), múltiplos creatives são essenciais. Formato: selfie-style video, direto pra câmera, do dono/hiring manager (o mais autêntico). Vale ser criativo pra chamar atenção — Jeremy viu um sales trainer jogando Big Macs no para-brisa do carro e depois virando pra câmera pra dizer 'we're hiring' e descrever o tipo de pessoa que queria. Também dá pra postar os mesmos vídeos organicamente em stories e, sobretudo, pra sua própria base de clientes — converter um cliente que já comprou em sales rep costuma render alguns dos melhores reps porque já acreditam no produto e vendem de experiência genuína.

**Key Advisory Questions:**
- "Você tem no mínimo 3-5 variações do ad de recrutamento?"
- "Já considerou recrutar dentro da sua própria base de clientes?"

**Actionable Techniques:**
1. Gravar 3-5 selfie-style videos com hooks/ângulos/energia diferentes
2. Usar criatividade que prende atenção no hook
3. Postar os vídeos organicamente em stories e para a base de clientes existente

**Signature Phrases:**
- "Make multiple versions. Dont run a single ad"
- "In the age of Andromeda... multiple creatives are essential"
- "posting to your customer base about the sales opportunity can actually be one of the best things youll ever do"

---

### 108. Image ads batem para nichos de contadores; light claim-based short text
**Source:** [Watch Me LIVE Scale This $250K/Mo Marketing Agency In 59 Mins](https://www.youtube.com/watch?v=QTOHLhShL9c)

Pro tip específico do case: para quem targeta accountants e o espaço de tax, image ads surpreendentemente esmagaram — além de webinars. Um membro do Jeremy Inner Circle (Daniel) domina esse nicho e seus link click-through rates consistentemente ficam acima de 2% com image ads, mais do que qualquer outro formato. São 'very light claim-based super short text image ads', com foto dele ou de alguém que 'parece um contador'. Isso reforça que o melhor formato de creative é dependente de nicho, não universal — em nichos que 'never watch videos' (ex.: blue collar), o comportamento de consumo muda o que funciona.

**Key Advisory Questions:**
- "Você testou image ads no seu nicho ou assume que vídeo é sempre melhor?"
- "O comportamento de consumo do seu público (assiste vídeo? só lê?) casa com o formato do ad?"

**Actionable Techniques:**
1. Testar image ads light claim-based short text em nichos como contadores
2. Usar foto de alguém que 'parece' o avatar do nicho
3. Escolher formato de creative pelo comportamento de consumo do nicho, não por regra universal

**Signature Phrases:**
- "image ads, surprisingly, have absolutely crushed for them in addition to webinars"
- "his link click-through rates consistently average above 2% with image ads"
- "There's very light claim-based super short text image ads"

---

### 109. Disclaimers atraem demografia sofisticada; a claim vira branding (padrão Hormozi)
**Core Framework:** Claim-as-Branding (Hormozi)
**Source:** [Watch Me LIVE Scale This $250K/Mo Marketing Agency In 59 Mins](https://www.youtube.com/watch?v=QTOHLhShL9c)

Colocar disclaimers/income disclaimers ativos não afasta a demografia certa — atrai uma mais sofisticada. No canal, Jeremy fala de million-dollar months mas imediatamente divulga que a probabilidade é 'near zero', citando o US Bureau of Labor Statistics (0.1% de chance de bater $10M/ano). A pessoa errada ouve o disclaimer e sai ('why would I watch that'); a pessoa certa (que já é rica e entende risk) pensa 'good on this guy for being honest'. Lição do maior player do coaching, Alex Hormozi: 'his claim is his branding' — nomes de produto como '$100M Offers' são branding, não income claim implícito. Então batize seu lead magnet/branding de forma consistente pra aliviar a pressão de compliance e, com disclosures corretos à demografia certa, aumentar trust dramaticamente. No case, o cliente tinha tirado 'seven-figure' do nome do lead magnet por medo de income claim.

**Key Advisory Questions:**
- "Seus disclaimers estão afastando a demografia errada e atraindo a sofisticada?"
- "Sua claim está codificada como branding de produto (estilo Hormozi) em vez de income claim solto?"

**Actionable Techniques:**
1. Adicionar disclaimers/disclosures ativos para filtrar e atrair a demografia certa
2. Transformar a claim em nome de produto/branding consistente (padrão $100M da Hormozi)

**Signature Phrases:**
- "disclaimers are actually your friend and bring a more sophisticated demographic out of your existing audience"
- "the biggest dog in the business coaching space, Mr. Alex Hormozi, is his claim is his branding"
- "proper disclosures to the right demographic typically increase trust dramatically"

---

### 110. Escalar o que é lucrativo em vez de 'split-testing your way into poverty'
**Core Framework:** Scale vs Split-Test
**Source:** [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI)

Marca de bom marketer: foco em SCALING. Negócios 'tinker their way into the ground' e 'split test their way into poverty'. Se algo transforma dólar em mais de um dólar e é lucrativo, escale (reinvestindo enquanto embolsa lucro) em vez de baixar spend pra proteger um ROAS alto. Case: cara com 25x ROAS em spend baixo, ao escalar caiu pra 19x, então baixou o spend de volta e ficou split-testando pra recuperar os 25x — erro. Um 25x ROAS a spend baixíssimo não é provável de segurar em $500k/mês. Bom marketer não só te diz isso — ele te dá um financial model com reinvestment rate que factoriza quanto você quer embolsar por mês; marketer ruim não financial-modela ('they'll just guess') e foca em split test em vez de escalar. Regra do Peter: 'I'm a big fan of scaling anything that's profitable' — escale o funil lucrativo e rode os testes em paralelo, nunca 'all in' num teste.

**Key Advisory Questions:**
- "Você está escalando o que é lucrativo ou baixando spend pra proteger um ROAS de vaidade?"
- "Seu marketer entrega um financial model com reinvestment rate ou só chuta?"

**Actionable Techniques:**
1. Escalar qualquer ação lucrativa e rodar testes de melhoria em paralelo
2. Exigir financial model com reinvestment rate que factoriza o quanto embolsar
3. Nunca ir all-in num único teste; aceitar ROAS menor em troca de mais volume/lucro

**Signature Phrases:**
- "they split test their way into poverty"
- "if you're turning a dollar into more than a dollar and it's profitable... scale instead"
- "a good marketer will not only tell you that they'll for pass it with financial modeling"
- "I'm a big fan of scaling anything that's profitable... Never go all in on a test"

---

## Cross-Cutting Synthesis

## Paid Traffic & Ads — como o sistema do Jeremy se conecta de ponta a ponta

O método parte de uma tese central: **replicate the organic sales process via paid advertising**. No orgânico o lead chega "AMX ready" à call por causa de aha moments acumulados; no paid, o cold lead não tem esse consumo — então todo o sistema existe para manufaturar esses momentos artificialmente e em escala. Isso rejeita o mito do "organic first": paid é a forma mais rápida de provar o offer, e ads são **gambling sofisticado** — entre no cassino com gambling budget e time frame de sobrevivência definidos.

**A fundação é o pixel.** O pixel é uma prediction machine com **recency bias** que persegue exatamente quem você reporta na results column. Daí a regra técnica-mãe do **Pixel Conditioning**: pixele APENAS a confirmation page dos qualificados, nunca a DQ page, otimizando por **Schedule ou Complete Registration** (nunca Lead). A **Broky Bait** — qualifying question com conditional logic — bifurca a thank you page antes do evento disparar, e a **Hydra** aplica o mesmo princípio em instant forms. O algoritmo trabalha em **prediction batches / buckets** de ~100.000 pessoas; condicionar o pixel decide se ele mostra o bucket qualified ou o unqualified. O case $400K/mês (ROAS 1.6x→3.4x com uma pergunta) e **value-based optimization** materializam isso.

**Sobre pixel limpo vem a conversion ladder:** ~50 conversões/semana **por ad set** para sair da learning phase — peso que só cresceu sob **Andromeda**. Andromeda também reescreveu o creative: **messaging controls targeting** (o algoritmo escaneia copy, vídeo, landing page, application), exigindo **25-30 unique ads diversificados**, dos quais só 1-3 distribuem. O **Thunderdome** (um ad por ad set, ABO, exclusão de 3s viewers) força o teste de distribuição; o **distribution re-test** (regra das 3 tentativas) recicla os que não gastaram. **Page relevancy** exige que a landing papagaie o ad nº1. A estrutura vira **cold + warm campaign** (broad + interest stack + lookalike stack), com **separação de pixel/URL** entre warm e cold para evitar stat-padding.

**Provados os winners, escala-se com disciplina.** Ad sets viram **Foundational Campaigns** — não se toca no vencedor, escala até o **ceiling**. Sobe-se pela **10-30% rule / Bully Method** ou pela **Cost per X strategy** com cost caps, respeitando settling windows. A **analogia dos poços de petróleo** ensina a variar messaging (novos pocket audiences) em vez de exaurir um só. **Optimization Blitzes** de 15 dias congelam o scaling para caçar bottlenecks. Decisões sempre sobre **cash collected, não revenue**, e com **Scale Plan** de ~20% de buffer de capacidade.

**Paralelo ao direct response rodam os supplement campaigns** — a metade "content marketing" de toda campanha (as três peças-core: DR strategy + conversion mechanism + supplements). A **Hammer Them** injeta 30-50 pieces em **four content quadrants** nos **four injection points** para elevar interest levels (curious→sold no **interest spectrum**), transformando closers em cashiers. As **content ad strategies** (Forester, Venus Fly Trap, Tornado) manufaturam warm audiences a centavos. Fecham o loop os **backend selling systems** (confirmation page, iPhone selfie video, blue text, value-dense emails), que dão ~17% de lift médio no show rate.

Tudo isso ancorado no **Financial Model / Five Levers** e na **bottleneck analysis** — e, a $15K/dia, na **infraestrutura de risk mitigation** (múltiplos domínios, 3 Business Managers, Fox Tag) que compra **inner peace at scale**. O sistema é circular: pixel condicionado → creative que targeta via messaging → distribuição testada → scaling sem quebrar learning → supplements que elevam interest → cash collected que financia mais spend.

## Sources

- [If I Wanted To Master Sales, I'd Watch This Video (FULL 4 HOUR COURSE)](https://www.youtube.com/watch?v=kbHDauEfpjk) — `kbHDauEfpjk.md`
- [This $140K/Mo Sauna Manufacturer Asked Me How To Hit $1M/Mo](https://www.youtube.com/watch?v=XjssFHR86a4) — `XjssFHR86a4.md`
- [Pixel Conditioning](https://jeremyhaynes.com/) — `skill-pixel-conditioning.md`
- [Scaling Ads 15k Day](https://jeremyhaynes.com/) — `skill-scaling-ads-15k-day.md`
- [Generate 40 50 Calls Daily](https://jeremyhaynes.com/) — `skill-generate-40-50-calls-daily.md`
- [Content Ads Cold Traffic](https://jeremyhaynes.com/) — `skill-content-ads-cold-traffic.md`
- [1 Business Coach vs 10 Business Owners](https://www.youtube.com/watch?v=2s2UmuNjzag) — `2s2UmuNjzag.md`
- [Helping This $400K/Mo Coaching Business Scale In 93 Mins](https://www.youtube.com/watch?v=ZmBxRJ1uzb8) — `ZmBxRJ1uzb8.md`
- [Helping This $1.3M/Mo Marketing Agency Owner Scale In 79 Mins](https://www.youtube.com/watch?v=OOc6FcMD_cA) — `OOc6FcMD_cA.md`
- [Watch Me LIVE Scale This $460K/Mo Marketing Agency In 92 Mins](https://www.youtube.com/watch?v=WClKHM9aKPE) — `WClKHM9aKPE.md`
- [The "Hammer Them" Advertising Strategy](https://jeremyhaynes.com/) — `longform-hammer-them.md`
- [Watch Me LIVE Scale This $2M/Mo Business Owner In 85 Mins](https://www.youtube.com/watch?v=ipMCyWJMpNk) — `ipMCyWJMpNk.md`
- [Call Funnel Blueprint](https://jeremyhaynes.com/) — `skill-call-funnel-blueprint.md`
- [Watch Me LIVE Fix This $500K/Mo AI Automation Business In 69 Mins](https://www.youtube.com/watch?v=z9x1OJUD8-Q) — `z9x1OJUD8-Q.md`
- [I Fixed This $300K/Mo Advertising Agency In 105 Mins](https://www.youtube.com/watch?v=1jMm0wGVu4w) — `1jMm0wGVu4w.md`
- [The Only Paid Advertising Strategy You Need To Scale Your Business](https://www.youtube.com/watch?v=K8wTVILM4zA) — `K8wTVILM4zA.md`
- [How To Consistently Get Qualified Leads (Pixel Conditioning)](https://www.youtube.com/watch?v=KNIJal9GqGY) — `KNIJal9GqGY.md`
- [Watch Me LIVE Scale This $508K/Month Info Business In 77 Mins](https://www.youtube.com/watch?v=a9qeY_A89X8) — `a9qeY_A89X8.md`
- [Watch Me LIVE Scale This $250K/Mo Marketing Agency In 59 Mins](https://www.youtube.com/watch?v=QTOHLhShL9c) — `QTOHLhShL9c.md`
- [Recruit Top Closers](https://jeremyhaynes.com/) — `skill-recruit-top-closers.md`
- [Answering Your BIGGEST Questions About Meta Andromeda](https://www.youtube.com/watch?v=gBO8-F8hdPA) — `gBO8-F8hdPA.md`
- [How To Spot A Sh*t Marketer...Before They Ruin Your Business](https://www.youtube.com/watch?v=05G9SZpdnLI) — `05G9SZpdnLI.md`
- [If You Want To Blow Up Your Organic With Paid Ads, Watch This](https://www.youtube.com/watch?v=QwZ3X7GGSVw) — `QwZ3X7GGSVw.md`
- [Watch Me Give A Room Of 50+ Entrepreneurs My Top $1M/Month Lessons](https://www.youtube.com/watch?v=uXZbuxfjxsQ) — `uXZbuxfjxsQ.md`
