export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50">
      <div className="h-px bg-gradient-to-r from-transparent via-[#00f3ff] to-transparent shadow-[0_0_10px_#00f3ff]" />

      <div className="bg-black/80 backdrop-blur-sm px-4 py-3">
        <p className="text-xs text-center text-gray-500">
          ARES — Audio Library Beats Group
          <br />
          Free Download / Stream:{" "}
          <a
            href="https://www.audiolibrary.com.co/audio-library-beats/ares"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00f3ff]/60 hover:text-[#00f3ff] transition-colors"
          >
            https://www.audiolibrary.com.co/audio-library-beats/ares
          </a>
          <br />
          Music promoted by Audio Library{" "}
          <a
            href="https://youtu.be/uF0kv8tfi3o"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00f3ff]/60 hover:text-[#00f3ff] transition-colors"
          >
            https://youtu.be/uF0kv8tfi3o
          </a>
        </p>
      </div>
    </footer>
  )
}
