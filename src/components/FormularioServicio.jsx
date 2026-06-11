import { useState } from "react";

export default function FormularioServicio({ onAgregar }) {
    const [form, setForm] = useState({
        cliente: '',
        prenda: '',
        tipoServicio: '',
        estado: 'Pendiente', // Estado por defecto
    });

    const [errores, setErrores] = useState({
        cliente: '',
        prenda: '',
        tipoServicio: '',
    });

    const [enviado, setEnviado] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    }

    function validarFormulario() {
        const nuevoErrores = {
            cliente: '',
            prenda: '',
            tipoServicio: '',
        };

        // Validación: Cliente obligatorio y mínimo 3 caracteres
        if (!form.cliente.trim()) {
            nuevoErrores.cliente = 'El cliente es obligatorio.';
        } else if (form.cliente.trim().length < 3) {
            nuevoErrores.cliente = 'El cliente debe tener mínimo 3 caracteres.';
        }

        // Validación: Prenda obligatoria
        if (!form.prenda.trim()) {
            nuevoErrores.prenda = 'La prenda es obligatoria.';
        }

        // Validación: Tipo de servicio obligatorio
        if (!form.tipoServicio) {
            nuevoErrores.tipoServicio = 'Seleccione un tipo de servicio.';
        }

        setErrores(nuevoErrores);

        // Retorna verdadero si no hay ningún mensaje de error asignado
        return !nuevoErrores.cliente && !nuevoErrores.prenda && !nuevoErrores.tipoServicio;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!validarFormulario()) return;

        try {
            setEnviado(true);
            // Simulación del retraso de guarda de 3 segundos
            await new Promise((resolve) => setTimeout(resolve, 3000));

            // Enviamos los datos recolectados al componente App.jsx
            onAgregar(form);
            
            // Limpieza completa del formulario conservando los valores por defecto
            setForm({
                cliente: '',
                prenda: '',
                tipoServicio: '',
                estado: 'Pendiente',
            });

            setErrores({
                cliente: '',
                prenda: '',
                tipoServicio: '',
            });
          
        } finally {
            setEnviado(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Registrar Servicio</h2>
            
            <div>
                <input 
                    type="text" 
                    name="cliente" 
                    value={form.cliente}
                    onChange={handleChange} 
                    placeholder="Nombre del Cliente" 
                />
                {/* Renderizado condicional de error justo debajo del campo */}
                {errores.cliente && <p className="error">{errores.cliente}</p>}
            </div>

            <div>
                <input 
                    type="text" 
                    name="prenda" 
                    value={form.prenda}
                    onChange={handleChange} 
                    placeholder="Prenda (ej. Camisa)" 
                />
                {errores.prenda && <p className="error">{errores.prenda}</p>}
            </div>

            <div>
                <select name="tipoServicio" value={form.tipoServicio} onChange={handleChange}>
                    <option value="">-- Seleccione un Servicio --</option>
                    <option value="Lavado">Lavado</option>
                    <option value="Secado">Secado</option>
                    <option value="Planchado">Planchado</option>
                    <option value="Lavado y planchado">Lavado y planchado</option>
                </select>
                {errores.tipoServicio && <p className="error">{errores.tipoServicio}</p>}
            </div>

            <div>
                <select name="estado" value={form.estado} onChange={handleChange}>
                    <option value="Pendiente">Pendiente</option>
                    <option value="En proceso">En proceso</option>
                    <option value="Entregado">Entregado</option>
                </select>
            </div>

            <button type="submit" disabled={enviado}>
                {enviado ? 'Guardando...' : 'Registrar Servicio'}
            </button>
        </form>
    );
}