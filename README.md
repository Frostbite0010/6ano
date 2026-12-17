# 6.º Ano — Hub de Estudo 📚✨

[🇵🇹 Português](#-português) · [🇬🇧 English](#-english)

App online: **https://frostbite0010.github.io/6ano/**

---

## 🇵🇹 Português

### O que é
Uma aplicação web **100% offline (PWA)** que reúne num só sítio o apoio ao estudo para o **6.º ano do Ensino Básico em Portugal** (11–12 anos), alinhada com as *Aprendizagens Essenciais* da Direção-Geral da Educação (DGE).

Nasceu como um projeto educativo pessoal, sem fins comerciais, pensado especialmente para crianças com dificuldades de aprendizagem (dislexia, disgrafia, PHDA, sobrecarga de memória de trabalho ou ansiedade aos testes) que beneficiam de ritmo calmo, pouco ruído visual e reforço positivo: perguntas curtas, 2–3 opções claras, folhas de regras e dicas acessíveis em qualquer questão, leitura em voz alta com velocidade normal ou lenta (`pt-PT`, `en-GB` e `es-ES`), sem temporizadores e sem castigos ("game over").

Cada disciplina tem uma mascote própria — o aluno escolhe o género da mascote logo no primeiro acesso e pode alterá-lo a qualquer momento no guarda-roupa ou na página inicial.

### Disciplinas e Mascotes
1. **Matemática** (*com o Bento / a Benta* 🦫) — **3 Unidades:**
   - *Unidade 1 — Números naturais:* potências, decomposição em fatores primos, máximo divisor comum (`m.d.c.`) e mínimo múltiplo comum (`m.m.c.`).
   - *Unidade 2 — Ângulos e rotações:* polígonos, ângulos complementares e suplementares, triângulos, reflexão axial, rotação, simetrias e rosáceas.
   - *Unidade 3 — Operações com frações:* frações equivalentes e irredutíveis, adição, subtração, multiplicação, potências, divisão e expressões numéricas.
2. **Ciências Naturais** (*com o Tico / a Tica* 🐢) — **4 Unidades:**
   - *Unidade A — Alimentos* · *Unidade B — Sistema digestivo* · *Unidade C — Sistema respiratório* · *Unidade D — Sistema cardiovascular* (inclui **laboratório interativo de respiração**).
3. **História e Geografia de Portugal (HGP)** (*com a Lusa / o Luso* 🦊) — **8 Unidades** (Sécs. XVIII–XIX, Século XX e Portugal Hoje):
   - *D4.1 a D6.5:* do século XVIII e Terramoto de 1755 ao Liberalismo, Regeneração, República, Estado Novo, 25 de Abril, Demografia e Economia/Turismo, com **Linha do Tempo interativa** e **Mapa Interativo de Portugal**.
4. **Português** (*com o Lino / a Lina* 🐱) — **4 Unidades:**
   - *Textos Diversos e Bases da Língua*, *Texto Narrativo e Sintaxe*, *Texto Dramático e Discurso* e *Texto Poético e Frase Complexa* (inclui **laboratório interativo de sintaxe**).
5. **Inglês** (*com a Pip / o Pip* 🦉) — **10 Unidades:**
   - Vocabulário com áudio, gramática, leitura simplificada, escrita guiada e compreensão oral (*Listening*) em inglês britânico.
6. **Espanhol** (*com o Paco / a Paca* 🦜) — **4 Unidades:**
   - *¡Hola! Mi cole y mi familia*, *Mi casa y me gusta comer*, *Ropa, compras y la ciudad* e *Rutinas, pasado y Falsos Amigos* (inclui áudio bilingue `es-ES` / `pt-PT` e **laboratório de Falsos Amigos**).

### O que tem
- **Hub unificado:** ecrã inicial com acesso rápido às 6 disciplinas, moedas, sequências, tema e perfil partilhado (`ano6_profile_v1`).
- **Palavras-chave em blocos curtos:** cartões visuais com áudio, tradução/definição e prática gradual.
- **Lições visuais passo a passo:** diagramas SVG interativos (grelhas de potências, árvores de fatores, ângulos, frações, sintaxe, respiração, mapas), truques de memória, testes rápidos sem penalização e folhas de regras inline.
- **Leitura interativa e Escrita guiada (*Escrever* / *Eu Explico*):** leitura frase a frase com modo **Foco de leitura**, inícios de frase, banco de palavras, checklist com ✓ verdes em tempo real, modelo de resposta e gravador de voz privado offline.
- **Desafios (repetição espaçada):** perguntas falhadas regressam até serem acertadas duas vezes seguidas à primeira.
- **Jogos de prémio** (sem temporizador nem derrotas): **Jogo da memória**, **Rebenta os balões** e **Roda da sorte**.
- **Guarda-roupa e Quarto com pré-visualização ("experimentar antes de comprar"):** o aluno pode clicar para experimentar acessórios e mobília na mascote/quarto antes de gastar moedas, além de colecionar cartas de curiosidades, medalhas e escudos de sequência.
- **Área dos pais** (protegida por PIN de 4 dígitos): resumo global no hub e detalhe por disciplina, taxa de acertos à primeira, perguntas difíceis, textos escritos, bloquear/desbloquear unidades e relatório pronto a partilhar por WhatsApp ou email.
- **Modo claro de alto contraste e Modo escuro** (`☀️ / 🌙`), layout responsivo (vertical e horizontal) e tipografia amiga da leitura (**Lexend** e **Baloo 2**).
- **100% offline (PWA):** instalável em telemóvel, tablet ou computador.

### Privacidade
Não existem contas, publicidade, cookies de rastreio nem servidores externos. Todo o progresso, moedas, escolhas de guarda-roupa/quarto, histórico, gravações de treino e o PIN dos pais ficam **guardados exclusivamente no dispositivo do utilizador** (`localStorage`, sob a chave partilhada `ano6_profile_v1` e chaves isoladas por disciplina). Nada é enviado para fora do dispositivo.

### Instalar no tablet (Android / Family Link)
1. Se o Chrome da criança só permitir sites aprovados, aprova o endereço na app Family Link → Controlos → Google Chrome → Sites aprovados.
2. Abre `https://frostbite0010.github.io/6ano/` no Chrome do tablet.
3. Menu (`⋮`) → **Instalar app** (ou *Adicionar ao ecrã principal*).
4. Abre a app uma vez com ligação à internet; a partir daí funciona totalmente offline.

### Atualizar
1. Atualiza os ficheiros HTML/JS pretendidos no repositório.
2. Incrementa `VERSION` em `sw.js` (por exemplo, `ano6-v10` → `ano6-v11`).
3. Os dispositivos com a PWA instalada recebem a nova versão automaticamente na próxima abertura com internet, sem perder qualquer progresso.

### Ficheiros
| Ficheiro / Pasta | Função |
|---|---|
| `index.html` | Hub principal de estudo, seleção de disciplinas, perfil e Área dos pais global |
| `shared/` | Perfil partilhado (`profile.js`) e fontes locais (`Lexend` e `Baloo 2`) |
| `matematica/` | Aplicação de Matemática (*Bento / Benta*) |
| `ciencias/` | Aplicação de Ciências Naturais (*Tico / Tica*) |
| `hgp/` | Aplicação de HGP (*Lusa / Luso*), imagens históricas e áudios |
| `portugues/` | Aplicação de Português (*Lino / Lina*) |
| `ingles/` | Aplicação de Inglês (*Pip / Pip*) e áudios de compreensão oral |
| `espanhol/` | Aplicação de Espanhol (*Paco / Paca*) |
| `sw.js` | Service Worker para cache e funcionamento offline |
| `manifest.webmanifest` | Metadados, nome e ícones da PWA instalada |
| `icons/` | Ícones da aplicação |

### Aviso Legal e Direitos de Autor
- **Projeto independente e sem fins lucrativos:** esta aplicação é um recurso educativo pessoal e gratuito, criado para apoiar o estudo em casa de alunos do 6.º ano em Portugal. **Não tem qualquer filiação, patrocínio, aprovação ou ligação** a editoras escolares, autores de manuais ou instituições oficiais.
- **Conteúdo original alinhado com o programa público:** a estrutura de temas segue exclusivamente o programa público nacional (*Aprendizagens Essenciais do 6.º ano* — Ministério da Educação / DGE). Todas as explicações, perguntas, exercícios, textos de leitura curtos e simplificados, esquemas interativos, mascotes SVG e ilustrações presentes na app foram redigidos e desenhados de forma original e independente para fins de estudo. **Este repositório não contém nem distribui páginas digitalizadas, PDFs, textos literais ou obras gráficas protegidas de manuais escolares comerciais.**
- **Recursos de terceiros:** as fontes **Lexend** e **Baloo 2** são distribuídas sob licença aberta (SIL Open Font License 1.1); os áudios de apoio utilizam a Web Speech API do navegador ou síntese vocal gerada localmente com modelos abertos (como Kokoro para o Inglês); eventuais fotografias históricas de HGP referem-se a acervo histórico de domínio público ou uso educativo ilustrativo.
- **Marcas registadas:** eventuais nomes ou marcas mencionadas por terceiros pertencem exclusivamente aos respetivos titulares.
- **Remoção de boa-fé:** caso algum titular de direitos considere que algum elemento deste repositório viola inadvertidamente direitos de autor ou propriedade intelectual, por favor abra uma *Issue* neste repositório no GitHub para que seja analisado e removido prontamente.
- **Complemento ao estudo:** este projeto é fornecido *"tal como está"* como ferramenta auxiliar de revisão e não substitui as aulas, os professores nem os materiais adotados pela escola.

---

## 🇬🇧 English

### What it is
A **100% offline-first Progressive Web App (PWA)** bringing together study support across six subjects for **6th-grade students in Portugal** (ages 11–12), aligned with Portugal's public national curriculum (*Aprendizagens Essenciais* — Directorate-General for Education, DGE).

Created as a personal, non-commercial educational project, it is especially designed for learners with learning difficulties (dyslexia, dysgraphia, ADHD, working-memory overload, or test anxiety) who benefit from calm pacing, low visual clutter, and steady encouragement: short questions, 2–3 clear choices, inline hints and rule sheets, normal/slow read-aloud (`pt-PT`, `en-GB`, and `es-ES`), zero timers, and zero punishment ("game over").

Each subject features its own companion mascot — on first launch the student picks their preferred mascot gender and can change it anytime in the wardrobe or on the home hub.

### Subjects & Mascots
1. **Matemática (Mathematics)** (*with Bento / Benta* 🦫) — **3 Units:**
   - *Unit 1 — Natural Numbers:* powers, prime factorization, greatest common divisor (`m.d.c.`), and least common multiple (`m.m.c.`).
   - *Unit 2 — Angles & Rotations:* polygons, complementary and supplementary angles, triangles, reflection, rotation, symmetry, and rosettes.
   - *Unit 3 — Operations with Fractions:* equivalent and irreducible fractions, addition, subtraction, multiplication, powers, division, and numeric expressions.
2. **Ciências Naturais (Natural Sciences)** (*with Tico / Tica* 🐢) — **4 Units:**
   - *Unit A — Food & Nutrients* · *Unit B — Digestive System* · *Unit C — Respiratory System* · *Unit D — Cardiovascular System* (includes an **interactive breathing lab**).
3. **História e Geografia de Portugal (HGP)** (*with Lusa / Luso* 🦊) — **8 Units** (18th–19th Centuries, 20th Century, and Portugal Today):
   - *D4.1 to D6.5:* from 18th-century Portugal and the 1755 Earthquake through Liberalism, Regeneration, the Republic, the Estado Novo dictatorship, the April 25 Revolution, Demographics, and Economy/Tourism, featuring an **interactive Timeline** and **Interactive Map of Portugal**.
4. **Português (Portuguese)** (*with Lino / Lina* 🐱) — **4 Units:**
   - *Diverse Texts & Language Foundations*, *Narrative Text & Syntax*, *Dramatic Text & Speech*, and *Poetic Text & Complex Sentences* (includes an **interactive syntax lab**).
5. **Inglês (English)** (*with Pip / Pip* 🦉) — **10 Units:**
   - Audio vocabulary, grammar practice, simplified reading, scaffolded writing, and British English listening comprehension.
6. **Espanhol (Spanish)** (*with Paco / Paca* 🦜) — **4 Units:**
   - *¡Hola! Mi cole y mi familia*, *Mi casa y me gusta comer*, *Ropa, compras y la ciudad*, and *Rutinas, pasado y Falsos Amigos* (includes bilingual `es-ES` / `pt-PT` audio and a **False Friends lab**).

### Features
- **Unified Hub:** central launcher with all 6 subjects in order, coins, study streaks, theme preference, and cross-subject profile sync (`ano6_profile_v1`).
- **Chunked Key Terms:** visual flashcards with audio, definitions/translations, and short practice sets.
- **Step-by-step Visual Lessons:** custom inline SVG diagrams (power grids, factor trees, angles, fractions, syntax trees, respiratory animations, maps), memory tricks, no-stakes quick checks, and inline rule sheets.
- **Interactive Reading & Scaffolded Writing (*Escrever* / *Eu Explico*):** sentence-by-sentence read-aloud with **Reading Focus** mode, sentence starters, audio word banks, live green-tick checklists, model answers, and a private offline voice recorder.
- **Spaced-Repetition Challenges:** missed questions return until answered correctly twice in a row on the first try.
- **Zero-Timer Reward Games:** **Memory Pairs**, **Balloon Pop**, and **Prize Wheel** — no timers and no losing.
- **Wardrobe & Room with Try-On Preview:** students can click and preview outfits and room decorations directly on their mascot/room before spending coins, plus collect fact cards, badges, and streak shields.
- **PIN-Protected Parents' Area:** hub-wide progress overview plus per-subject analytics, first-try accuracy, hardest questions, written responses, unit lock/unlock toggles, and 1-click WhatsApp/email progress reports.
- **High-Contrast Light & Dark Mode** (`☀️ / 🌙`), responsive portrait & landscape layout, and dyslexia-friendly fonts (**Lexend** & **Baloo 2**).
- **100% Offline PWA:** installable on mobile, tablet, or desktop.

### Privacy
There are no user accounts, no ads, no analytics/tracking, and no backend servers. All progress, coins, wardrobe/room selections, practice history, audio recordings, and the parents' PIN are **stored strictly on the user's device** in `localStorage` (under `ano6_profile_v1` and isolated per-subject keys). Nothing leaves the device.

### Install on a tablet (Android / Family Link)
1. If the child's Chrome only permits approved websites, approve the URL in Family Link → Controls → Google Chrome → Approved sites.
2. Open `https://frostbite0010.github.io/6ano/` in Chrome on the tablet.
3. Menu (`⋮`) → **Install app** (or *Add to Home screen*).
4. Open once while online; after that, the app works fully offline.

### Updating
1. Update the relevant HTML/JS files in the repository.
2. Bump `VERSION` in `sw.js` (e.g., `ano6-v10` → `ano6-v11`).
3. Installed tablets receive the update automatically the next time they open online, keeping all saved progress intact.

### Files
| File / Folder | Purpose |
|---|---|
| `index.html` | Main study hub, subject launcher, shared profile settings, and global Parents' Area |
| `shared/` | Shared profile helper (`profile.js`) and local fonts (`Lexend` and `Baloo 2`) |
| `matematica/` | Mathematics app (*Bento / Benta*) |
| `ciencias/` | Natural Sciences app (*Tico / Tica*) |
| `hgp/` | History & Geography of Portugal app (*Lusa / Luso*), historical imagery, and audio |
| `portugues/` | Portuguese app (*Lino / Lina*) |
| `ingles/` | English app (*Pip / Pip*) and listening audio tracks |
| `espanhol/` | Spanish app (*Paco / Paca*) |
| `sw.js` | Service Worker for offline caching |
| `manifest.webmanifest` | Installed PWA metadata, name, and icons |
| `icons/` | Application icons |

### Legal Notice & Copyright
- **Independent, non-commercial project:** this application is a free, personal educational resource created to support home study for 6th-grade students in Portugal. **It is not affiliated with, sponsored by, endorsed by, or connected to** any textbook publisher, textbook author, or educational institution.
- **Original content aligned with the public curriculum:** topic organization follows solely Portugal's public national curriculum (*Aprendizagens Essenciais do 6.º ano* — Ministério da Educação / DGE). All explanations, questions, exercises, short simplified reading passages, interactive diagrams, SVG mascots, and illustrations in this app were independently authored and drawn for study support. **This repository does not include, host, or distribute textbook scans, PDFs, verbatim textbook excerpts, or copyrighted publisher artwork.**
- **Third-party resources:** **Lexend** and **Baloo 2** fonts are used under the SIL Open Font License 1.1; spoken audio uses the browser's Web Speech API or locally generated open-weight TTS models (such as Kokoro for English listening); historical reference images in HGP are included strictly for illustrative educational use / public-domain historical context.
- **Trademarks:** any third-party names or trademarks remain the property of their respective owners.
- **Good-faith takedown notice:** if any rights holder believes that any material in this repository inadvertently infringes copyright or intellectual property rights, please open a GitHub issue in this repository and it will be promptly reviewed and removed.
- **Study supplement only:** provided *"as is"* for personal revision and does not replace classroom instruction, teachers, or school-adopted textbooks.
