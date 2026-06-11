import ServicioCard from "./ServicioCard";

export default function ListaServicios({ servicios, onDelete }) {
    return (
        <section>
            <h2>Servicios Registrados</h2>
            {servicios.length === 0 ? (
                <p>No hay servicios registrados</p>
            ) : (
                servicios.map((servicio) => (
                    <ServicioCard
                        key={servicio.id}
                        id={servicio.id}
                        cliente={servicio.cliente}
                        prenda={servicio.prenda}
                        tipoServicio={servicio.tipoServicio}
                        estado={servicio.estado}
                        onDelete={onDelete}
                    />
                ))
            )}
        </section>
    );
}