// 1. Iterator interfeysi
interface Iterator<T> {
  hasNext(): boolean;
  next(): T;
}

// 2. Collection interfeysi
interface Collection<T> {
  getIterator(): Iterator<T>;
}

// 3. Song klassi
class Song {
  constructor(
    public readonly title: string,
    public readonly artist: string,
    public readonly duration: string
  ) {}
}

// 4. Playlist klassi — ichki ro'yxat private, tashqaridan to'g'ridan-to'g'ri murojaat yopiq
class Playlist implements Collection<Song> {
  private songs: Song[] = [];

  addSong(song: Song): void {
    this.songs.push(song);
  }

  getIterator(): Iterator<Song> {
    return new SongIterator([...this.songs]);
  }
}

// 5. SongIterator klassi
class SongIterator implements Iterator<Song> {
  private index: number = 0;

  constructor(private readonly songs: Song[]) {}

  hasNext(): boolean {
    return this.index < this.songs.length;
  }

  next(): Song {
    if (!this.hasNext()) {
      throw new Error("Pleylistda boshqa qo'shiq qolmadi!");
    }
    const song = this.songs[this.index];
    this.index++;
    return song;
  }
}

// 6. PlaylistRunner klassi
class PlaylistRunner {
  static run(): void {
    const playlist = new Playlist();

    // Kamida 5 ta qo'shiq qo'shamiz
    playlist.addSong(new Song("O'zbegim", "Sherali Jo'rayev", "4:35"));
    playlist.addSong(new Song("Kel yashaylik", "Yalla", "3:50"));
    playlist.addSong(new Song("Vatan", "Sevara Nazarkhan", "4:12"));
    playlist.addSong(new Song("Blinding Lights", "The Weeknd", "3:20"));
    playlist.addSong(new Song("Shape of You", "Ed Sheeran", "3:53"));

    const iterator = playlist.getIterator();

    console.log("Pleylistdagi qo'shiqlar:");
    let number = 1;
    while (iterator.hasNext()) {
      const song = iterator.next();
      console.log(`${number}. ${song.title} — ${song.artist} (${song.duration})`);
      number++;
    }
  }
}

PlaylistRunner.run();
