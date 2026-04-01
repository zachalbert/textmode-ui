import { CharAnimLite } from "./components/CharAnimLite";
import { CharacterRepeater } from "./components/Repeater";
import { TileBox } from "./components/TileBox";

function App() {
  return (
    <div className="min-h-screen p-8">
      <div className="textmode max-w-3xl mx-auto">
        <h1 className="mb-4">TextMode</h1>
        <TileBox height={8} />
        <div className="ml-[1ch] text-amber-300">
          <CharAnimLite fps={8} frames={["░".repeat(30), "▒".repeat(30), "▓".repeat(30), "█".repeat(30)]} />
        </div>
        <div className="mt-6">
          <CharacterRepeater glyph="█" percent={0.5} />
        </div>
      </div>
    </div>
  );
}

export default App;
