import { useMemo, useState } from "react";

export default function App() {
  const [players, setPlayers] = useState(7);
  const [impostors, setImpostors] = useState(1);

  const [roles, setRoles] = useState([]); // tamaño REAL de la ronda
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const total = useMemo(() => roles.length, [roles]); // ✅ cantidad real

  const clampInt = (val, min, max) => {
    const n = parseInt(val, 10);
    if (Number.isNaN(n)) return min;
    return Math.min(max, Math.max(min, n));
  };

  const startGame = () => {
    const safePlayers = clampInt(players, 3, 50);
    const safeImpostors = clampInt(impostors, 1, safePlayers - 1);

    let tempRoles = Array.from({ length: safePlayers }, () => "Crewmate");

    const chosen = new Set();
    while (chosen.size < safeImpostors) {
      chosen.add(Math.floor(Math.random() * safePlayers));
    }
    for (const idx of chosen) tempRoles[idx] = "Impostor";

    setRoles(tempRoles);
    setCurrent(0);
    setRevealed(false);
    setFinished(false);
    setGameStarted(true);
  };

  const nextPlayer = () => {
    setRevealed(false);

    setCurrent((c) => {
      if (c + 1 < total) return c + 1;

      // terminó
      setGameStarted(false);
      setFinished(true);
      return c;
    });
  };

  const resetGame = () => {
    setGameStarted(false);
    setFinished(false);
    setRoles([]);
    setCurrent(0);
    setRevealed(false);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-black text-white">
      {!gameStarted ? (
        <div className="text-center space-y-5">
          <h1 className="text-4xl font-bold">Juego Impostor</h1>

          {finished && (
            <p className="text-green-300">
              Listo ✅ Todos vieron su rol. ¡Que empiece el juego!
            </p>
          )}

          <div className="space-y-2">
            <p className="text-lg">Cantidad de jugadores:</p>
            <input
              type="number"
              min="3"
              max="50"
              value={players}
              onChange={(e) => setPlayers(clampInt(e.target.value, 3, 50))}
              className="bg-gray-800 text-white p-2 rounded border border-gray-600 w-28 text-center"
            />
          </div>

          <div className="space-y-2">
            <p className="text-lg">Cantidad de impostores:</p>
            <input
              type="number"
              min="1"
              max={Math.max(1, players - 1)}
              value={impostors}
              onChange={(e) =>
                setImpostors(clampInt(e.target.value, 1, Math.max(1, players - 1)))
              }
              className="bg-gray-800 text-white p-2 rounded border border-gray-600 w-28 text-center"
            />
          </div>

          <button
            onClick={startGame}
            className="bg-red-500 px-8 py-3 rounded-2xl text-lg hover:bg-red-600"
          >
            Empezar Juego
          </button>

          {finished && (
            <button
              onClick={resetGame}
              className="block mx-auto text-sm text-gray-300 underline"
            >
              Reiniciar
            </button>
          )}
        </div>
      ) : (
        <div className="text-center space-y-7">
          <h2 className="text-2xl font-semibold">
            Jugador {current + 1} / {total}
          </h2>

          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              className="bg-blue-500 px-8 py-4 rounded-2xl text-lg hover:bg-blue-600"
            >
              Tocar para revelar rol
            </button>
          ) : (
            <div className="space-y-6">
              <h1
                className={`text-5xl font-bold ${
                  roles[current] === "Impostor"
                    ? "text-red-500"
                    : "text-green-400"
                }`}
              >
                {roles[current]}
              </h1>

              <button
                onClick={nextPlayer}
                className="bg-gray-700 px-8 py-3 rounded-2xl hover:bg-gray-600"
              >
                Ocultar y pasar al siguiente
              </button>
            </div>
          )}

          <button
            onClick={resetGame}
            className="text-sm text-gray-400 underline"
          >
            Reiniciar juego
          </button>
        </div>
      )}
    </div>
  );
}