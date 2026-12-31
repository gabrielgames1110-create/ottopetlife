# Site Otto Life Pet

Site estático do hotel pet Otto Life Pet (Venâncio Aires – RS).

## Páginas

| Arquivo | Página |
| --- | --- |
| `index.html` | Site principal |
| `natal.html` | Campanha de Natal |
| `mapa.html` | Mapa incorporado |
| `logo-3d-plaquinha.html` | Logo 3D |

## Vídeos (precisam ser adicionados)

Dois vídeos não vieram neste pacote por causa do limite de tamanho. Copie os dois para dentro desta mesma pasta, com estes nomes exatos, antes de publicar:

- `video-otto-hd.mp4` — usado em `index.html`
- `natal-video-v1.mp4` — usado em `natal.html`

Sem eles o site abre normalmente, só os blocos de vídeo ficam vazios.

## Área de avaliações do Google

A seção "O que as famílias dizem" fica entre "Nosso espaço" e "Agendamento". Ela busca os dados em duas fontes, nesta ordem:

1. `api/avaliacoes` — função que consulta a API do Google (só funciona na Vercel).
2. `avaliacoes.json` — arquivo simples, editável à mão.

Sem nenhuma das duas, a seção mostra só o convite para avaliar. Ela nunca inventa avaliação.

### Ligar a busca automática (Vercel)

1. No Google Cloud, crie um projeto, ative a **Places API (New)** e gere uma chave.
2. Na Vercel, em Settings → Environment Variables, crie:
   - `GOOGLE_MAPS_API_KEY` — a chave
   - `GOOGLE_PLACE_ID` — `ChIJm0YpBQCRHJURYhCPrufSW8A` (o Place ID da Otto, já descoberto)
3. Publique de novo. O arquivo `api/avaliacoes.js` já está pronto.

A API devolve no máximo 5 avaliações por consulta e os termos do Google não permitem guardar o texto delas, por isso a função usa cache curto, de 6 horas.

### Botão "Deixar minha avaliação" (não precisa de API)

Esse botão é só um link. Para ele abrir direto a caixa de avaliação do perfil da Otto, preencha **um** destes campos em `avaliacoes.json`:

- `linkAvaliar` — o link curto do painel do Google Business Profile, em "Pedir avaliações". Fica assim: `https://g.page/r/CODIGO/review`. Só quem administra o perfil consegue copiar.
- `placeId` — o identificador fixo do local, achado no Place ID Finder do Google. O site monta sozinho `https://search.google.com/local/writereview?placeid=...`.

**Já está preenchido.** O `placeId` da Otto é `ChIJm0YpBQCRHJURYhCPrufSW8A`, tirado do endereço do perfil no Google Maps, e o botão abre `https://search.google.com/local/writereview?placeid=ChIJm0YpBQCRHJURYhCPrufSW8A`. O link "Ver no Google" abre `https://maps.google.com/?cid=13860904170670723170`.

Se o Alex pegar o link curto em "Pedir avaliações", é só colar em `linkAvaliar`: ele passa na frente do `placeId`. O Place ID nunca muda; o link `g.page` pode mudar.

Atenção: o link de "Compartilhar" do Google Maps abre o perfil, não o formulário de avaliação.

### Preencher à mão (qualquer hospedagem)

Edite `avaliacoes.json`:

```json
{
  "placeId": "ChIJ...",
  "nota": 4.9,
  "total": 37,
  "avaliacoes": [
    { "autor": "Nome", "nota": 5, "quando": "há 2 semanas", "texto": "..." }
  ]
}
```

**Já vem preenchido** com 8 avaliações reais copiadas do perfil da Otto no Google (nota 5,0, 23 avaliações no total), com o texto de cada uma exatamente como a pessoa escreveu. É uma foto do momento: não se atualizam sozinhas enquanto a API não estiver ligada. Para tirar ou acrescentar, é só editar a lista. Nunca invente avaliação aqui.

## Publicar no GitHub Pages

1. Crie um repositório novo e envie todos os arquivos desta pasta na raiz dele.
2. No repositório, vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve. O endereço sai em alguns minutos, no formato `https://<usuario>.github.io/<repositorio>/`.

Obs.: no GitHub Pages a pasta `api/` não roda. As avaliações vêm só do `avaliacoes.json`.

## Publicar na Vercel

O arquivo `vercel.json` já está configurado. Na Vercel, use **Add New → Project**, importe o repositório e publique sem mudar nada. A pasta raiz é a própria raiz do repositório.

## Observações

- Todas as imagens estão em `.webp` e os caminhos são relativos, então o site funciona em qualquer subpasta.
- Para trocar uma foto, substitua o arquivo `.webp` mantendo o mesmo nome.
- A assinatura "Site por Brévon" fica no canto direito do rodapé das duas páginas (`brevon-logo.webp`) e leva para `https://www.instagram.com/somosbrevon/`.
- A decoração de fim de ano (fio dourado e confete) é controlada no design pela chave **Ano Novo**. A de Natal continua no arquivo, desligada, na chave **Natal**.
