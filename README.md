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

## Publicar no GitHub Pages

1. Crie um repositório novo e envie todos os arquivos desta pasta na raiz dele.
2. No repositório, vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve. O endereço sai em alguns minutos, no formato `https://<usuario>.github.io/<repositorio>/`.

## Publicar na Vercel

O arquivo `vercel.json` já está configurado. Na Vercel, use **Add New → Project**, importe o repositório e publique sem mudar nada. A pasta raiz é a própria raiz do repositório.

## Observações

- Todas as imagens estão em `.webp` e os caminhos são relativos, então o site funciona em qualquer subpasta.
- Para trocar uma foto, substitua o arquivo `.webp` mantendo o mesmo nome.
- A assinatura "Site por Brévon" fica no canto direito do rodapé das duas páginas (`brevon-logo.webp`) e leva para `https://www.instagram.com/somosbrevon/`.
