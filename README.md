# RRSystens — Site institucional

Landing page institucional em Angular standalone, com identidade Tech Premium (dark + turquesa), layout responsivo e portfólio interativo com seis projetos.

## Requisitos
- Node.js compatível com Angular 22 (consulte https://angular.dev/reference/versions)
- npm

## Executar localmente
```bash
npm install
npm start
```
Acesse `http://localhost:4200`.

## Gerar build de produção
```bash
npm run build
```
Os arquivos serão gerados em `dist/rrsystens-site/browser`.

## Configuração obrigatória antes de publicar
Edite `src/app/site.config.ts`:
- `email`: endereço que receberá os pedidos. O formulário abre o aplicativo de e-mail padrão via `mailto:`.
- `whatsapp`: número com DDI e DDD, somente números (ex.: `5591999999999`). O botão flutuante aparece quando o número estiver configurado.
- `instagram` e `linkedin`: links oficiais, caso deseje incluí-los futuramente.
- `location`: localização exibida na seção de contato.

## Personalização do portfólio
Os seis cases estão no array `projects` de `src/app/app.component.ts`. Atualize descrições, funcionalidades e tecnologias para refletir exatamente o que foi entregue em cada projeto. Os visuais atuais são mockups CSS ilustrativos, não capturas reais dos sistemas.

## Observações
- Não foram inventados depoimentos, métricas, clientes adicionais ou resultados de negócio.
- O formulário valida os campos e abre um e-mail via `mailto:`. Para envio sem depender do cliente de e-mail, conecte-o a uma API/back-end ou serviço de formulários.
- Os textos e os contatos são editáveis; substitua os dados de configuração antes de publicar.
- Fontes são carregadas do Google Fonts. Para operação totalmente local/offline, hospede os arquivos de fonte no projeto.
