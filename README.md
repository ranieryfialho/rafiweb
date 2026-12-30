# rafiweb

**Um portfólio em que cada projeto é um lugar de uma ilha 3D.**

[rafiweb.com.br](https://rafiweb.com.br) · Português e inglês

![Visão geral da ilha 3D, com uma placa sobre a construção de cada projeto](docs/readme/ilha.webp)

## A história

O portfólio anterior era uma página comum: um fundo animado, uma grade de cartões e pouca explicação sobre cada projeto. Os trabalhos mais fortes, como o MedGuia, nem apareciam.

A nova versão começou com uma pergunta: como mostrar o trabalho sem cair em mais uma lista de cartões? A primeira ideia foi uma mesa de trabalho noturna em 3D. Foi descartada por lembrar demais outros portfólios.

Ficou a ilha. Cada construção representa um projeto e conta algo sobre ele. Ao rolar a página, a câmera voa de um lugar ao outro. Ao clicar em uma placa, ela vai direto. No fim da viagem, o site volta a ser uma página simples, feita para ler.

## Os projetos na ilha

| Lugar | Projeto | O que a construção conta |
|---|---|---|
| Clínica | MedGuia | O prédio central, com a cruz acesa: a plataforma de saúde em que trabalho hoje |
| Casa solar | Sol Planet | Painéis no telhado e energia correndo pelos fios até o poste |
| Praça do jaleco | Jaleco Empreendedor | Oito colunas douradas que crescem, uma para cada pilar do método, entre os cacos de vidro da abertura do site |
| Pedreira | Agreste BI | Blocos de granito, guindaste e caminhão |
| Farol | Status Monitor | Vigia a costa, com uma luz para cada um dos 13 sites monitorados |
| Torre de rádio | Concord | Ondas que saem da antena |
| Canteiro de obras | Blueprint | A casa sai da planta, bloco por bloco. O bloco vermelho, com alerta, espera do lado de fora |
| Oficina | AI Notch, Open BitDo e open-turzx | Ferramentas para o computador, transformadas em objetos gigantes |
| Escola | Sobre mim | Os mais de dez anos como educador |

A Blueprint é uma skill de código aberto para agentes de IA. Ela tem integração com o Google Stitch pela API MCP (JSON-RPC): gera telas a partir de uma imagem de referência e guarda as aprovadas no projeto. A chave fica só no computador do usuário. O código está em [ranieryfialho/blueprint](https://github.com/ranieryfialho/blueprint).

![Parada da câmera no canteiro de obras da Blueprint](docs/readme/blueprint.webp)

![Parada da câmera na praça do Jaleco Empreendedor](docs/readme/jaleco.webp)

![Parada da câmera na clínica do MedGuia](docs/readme/medguia.webp)

Cada projeto também tem uma página própria, com o problema, a solução, as decisões técnicas e as imagens.

![Página do case da Blueprint](docs/readme/case.webp)

## Decisões de design

- **Tudo é desenhado em código.** Prédios, árvores, mar e avatar são geometria gerada com Three.js, sem arquivos de modelo 3D.
- **Uma paleta só.** Azul de mar noturno, luz de lamparina e verde de ilha seguem do topo até o rodapé.
- **O 3D fica onde faz diferença.** Ele aparece no topo e no avatar. O restante é HTML estático.
- **Ninguém fica de fora.** Sem WebGL, o texto e os links continuam na página. Para quem prefere menos movimento, a ilha fica parada e as placas abrem os cases.
- **A cena descansa.** Fora da tela, a ilha para de ser desenhada.

![Seção Sobre, com o avatar 3D](docs/readme/sobre.webp)

## Tecnologias

| Parte | Ferramentas |
|---|---|
| Site | Astro 7, React 19, TypeScript, Tailwind CSS 4 |
| 3D | Three.js, React Three Fiber |
| Movimento | GSAP, Lenis |
| Contato | Serviço em Node.js com Resend, em Docker |
| Qualidade | Vitest, com um teste para cada critério de aceite, e ESLint |
| Publicação | GitHub Actions para uma VPS própria |

Um agendamento diário atualiza a lista de repositórios do GitHub. A publicação é bloqueada se algum case estiver incompleto.
