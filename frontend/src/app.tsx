
import { useState } from "react";
import Header from "./Header/Header";
import Form from "./Orders/Form/Form";
import Map from "./Orders/Map/Map";
import List from "./Orders/List/List";

function App() {
  const [direccionDestino, setDireccionDestino] = useState("");
  const [displayNameOrigen, setDisplayNameOrigen] = useState("");
  const [displayNameDestino, setDisplayNameDestino] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased selection:bg-orange-100">
      <Header />

      <main className="flex-1 w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-6 pb-24">
        <Form onDireccionChange={setDireccionDestino} />

        <Map
          direccionDestino={direccionDestino}
          displayNameOrigen={displayNameOrigen}
          displayNameDestino={displayNameDestino}
          onDisplayNameOrigen={setDisplayNameOrigen}
          onDisplayNameDestino={setDisplayNameDestino}
        />

        <List />
      </main>
    </div>
  );
}

export default App;
