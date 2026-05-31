export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  emoji: string;
  duration: number; // seconds
  src?: string;     // caminho do arquivo de áudio (ex: "/audio/musica.mp3")
}
