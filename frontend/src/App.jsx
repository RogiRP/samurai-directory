import { useState, useEffect } from "react";
import samuraiService from "./services/samurais";
import SamuraiForm from "./components/SamuraiForm";
import SamuraiList from "./components/SamuraiList";

const App = () => {
  const [samurais, setSamurais] = useState([]);

  useEffect(() => {
    samuraiService.getAll().then((data) => setSamurais(data));
  }, []);

  const addSamurai = (newSamurai) => {
    samuraiService.create(newSamurai).then((created) => {
      setSamurais(samurais.concat(created));
    });
  };

  const deleteSamurai = (id) => {
    samuraiService.remove(id).then(() => {
      setSamurais(samurais.filter((samurai) => samurai.id !== id));
    });
  };

  return (
    <div>
      <h1>Samurai Directory</h1>
      <h2>Add a new samurai</h2>
      <SamuraiForm onAdd={addSamurai} />
      <h2>Samurais</h2>
      <SamuraiList samurais={samurais} onDelete={deleteSamurai} />
    </div>
  );
};

export default App;
