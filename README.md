# Travelgram

Explore a traveler profile and expand locally selected travel photos.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

Credits and licensing are linked under each image. Additional images selected in the browser stay on the device.

## Project structure

Page content stays in the document. Styles and bundled images are served from assets. Interactive behavior lives in src/ui.

## Verification

Open the page through the local server and check the layout at desktop and mobile widths.

<!-- fluxo -->
## Fluxo da aplicação

Escolha **Adicionar fotos à sessão** e selecione uma imagem local. O álbum mantém a foto de Busan e acrescenta a imagem selecionada até a próxima recarga. O exemplo usa a imagem da M101 com crédito a NASA / ESA, incluída no projeto Fotoblog.

**1. Álbum de Busan**

![Álbum de Busan](docs/fluxo/1.png)

**2. Foto adicionada à sessão**

![Foto adicionada à sessão](docs/fluxo/2.png)
<!-- /fluxo -->
