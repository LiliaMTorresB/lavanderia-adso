import { useState } from 'react';
import FormularioServicio from './components/FormularioServicio.jsx';
import ListaServicios from './components/ListaServicios.jsx';

function App() {
  // Estado para la lista de servicios de lavandería
  const [servicios, setServicios] = useState([]);

  // Agrega un servicio dándole una identidad única (id)
  function agregarServicio(servicioNuevo) {
    const nuevoServicio = {
      id: Date.now(),
      ...servicioNuevo
    };
    setServicios([...servicios, nuevoServicio]);
  }

  // Elimina un servicio filtrando el arreglo por su ID
  function eliminarServicio(id) {
    const serviciosActualizados = servicios.filter(servicio => servicio.id !== id);
    setServicios(serviciosActualizados);
  }

  return (
    <div>
      <h1>Lavandería ADSO</h1>

      {/* Pasamos la función de registro mediante props */}
      <FormularioServicio onAgregar={agregarServicio} /> 
      
      {/* Pasamos la colección de servicios y la función de remoción */}
      <ListaServicios servicios={servicios} onDelete={eliminarServicio} /> 
    </div>
  );
}

export default App;