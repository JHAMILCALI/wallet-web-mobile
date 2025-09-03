import { useState } from "react";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import abi from "./abi/NombreGlobal.json";
import "./index.css";

function App() {
  const { isConnected } = useAccount();
  const [nuevoNombre, setNuevoNombre] = useState("");

  // 🔹 Leer el nombre actual
  const { data: nombreActual, refetch } = useReadContract({
    abi,
    address: "0x484aFb28CafD948429651f9b45edbf2959AB4E9B",
    functionName: "nombreActual",
  });

  // 🔹 Escribir (cambiar nombre)
  const { writeContract, isPending } = useWriteContract();

  const cambiarNombre = async () => {
    if (!nuevoNombre) return;
    try {
      await writeContract({
        abi,
        address: "0x484aFb28CafD948429651f9b45edbf2959AB4E9B",
        functionName: "setNombre",
        args: [nuevoNombre],
      });
      setNuevoNombre("");
      setTimeout(() => refetch(), 3000);
    } catch (err) {
      console.error("Error al cambiar nombre:", err);
    }
  };

  // 🔹 Leer historial (últimos 5 cambios)
  const { data: cambios } = useReadContract({
    abi,
    address: "0x484aFb28CafD948429651f9b45edbf2959AB4E9B",
    functionName: "getUltimosCambios",
    args: [5],
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 flex flex-col items-center py-10">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
        DApp Cambia Nombre
      </h1>

      {/* Botón conectar wallet */}
      <ConnectButton />

      {isConnected && (
        <div className="w-full max-w-lg mt-8 bg-gray-800/60 p-6 rounded-2xl shadow-lg border border-gray-700">
          {/* Nombre actual */}
          <h2 className="text-2xl font-semibold mb-3 text-blue-400">Nombre actual</h2>
          <p className="text-lg mb-4">
            {typeof nombreActual === "string"
              ? nombreActual
              : nombreActual
              ? JSON.stringify(nombreActual)
              : "Cargando..."}
          </p>

          {/* Input y botón */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Escribe un nuevo nombre..."
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
              className="border border-gray-600 bg-gray-900 text-gray-100 px-3 py-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={cambiarNombre}
              disabled={isPending}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {isPending ? "Confirmando..." : "Cambiar"}
            </button>
          </div>

          {/* Historial */}
          <h3 className="text-xl font-semibold mt-8 mb-4 text-purple-400">Últimos cambios</h3>
          {Array.isArray(cambios) && cambios.length > 0 ? (
            <div className="space-y-3">
              {cambios.map((c, i) => (
                <div
                  key={i}
                  className="bg-gray-900/70 p-3 rounded-lg border border-gray-700 shadow-sm"
                >
                  <p>
                    <span className="font-semibold text-blue-400">Nombre:</span> {c.nombre}
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-purple-400">Por:</span>{" "}
                    {c.cambiador.slice(0, 6)}...{c.cambiador.slice(-4)}
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-green-400">Fecha:</span>{" "}
                    {new Date(Number(c.timestamp) * 1000).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No hay cambios aún.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
