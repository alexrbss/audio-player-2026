# 🎵 Audio Player — Next.js

Player de áudio completo construído com **Next.js 14**, **TypeScript** e **Tailwind CSS**.

## Funcionalidades

- ▶ / ⏸ Play e Pause
- ⏮ / ⏭ Navegar entre faixas (se > 3s toca, volta ao início; senão, faixa anterior)
- ◀10 / 10▶ Recuar e avançar 10 segundos
- Barra de progresso (seek) interativa
- Controle de volume com mute/desmute
- Velocidade de reprodução: 0.5× a 2×
- Modo aleatório (shuffle)
- Repetição: desligado / repetir tudo / repetir uma faixa
- Faixa ativa destacada com animação de barras
- Suporte a arquivos de áudio reais (`<audio>` HTML5)

## Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css       # estilos globais + range inputs personalizados
│   ├── layout.tsx        # layout raiz
│   └── page.tsx          # página principal
├── components/
│   ├── AudioPlayer.tsx   # componente principal (UI + lógica de apresentação)
│   ├── PlaylistItem.tsx  # item da playlist
│   ├── SeekBar.tsx       # barra de progresso
│   └── VolumeControl.tsx # controle de volume
├── data/
│   └── tracks.ts         # lista de faixas (edite aqui para adicionar músicas)
├── hooks/
│   └── useAudioPlayer.ts # hook com toda a lógica do player
└── types/
    └── track.ts          # interface Track
```

## Instalação e uso

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar em modo desenvolvimento
npm run dev

# 3. Acessar no navegador
# http://localhost:3000
```

## Adicionando músicas reais

1. Coloque os arquivos `.mp3` (ou `.ogg`, `.wav`) em `public/audio/`
2. Edite `src/data/tracks.ts` e adicione a propriedade `src`:

```ts
{
  id: 1,
  title: "Minha Música",
  artist: "Artista",
  album: "Álbum",
  emoji: "🎵",
  duration: 210,
  src: "/audio/minha-musica.mp3",
}
```

O hook `useAudioPlayer` detecta automaticamente o `src` e usa o elemento `<audio>` nativo
em vez da simulação de tempo.

## Build para produção

```bash
npm run build
npm start
```
