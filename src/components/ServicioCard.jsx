export default function ServicioCard({ id, cliente, prenda, tipoServicio, estado, onDelete }) {
    return (
        <article className="servicio-card">
            <h2>👤 {cliente}</h2>
            <p>🧥 <strong>Prenda:</strong> {prenda}</p>
            <p>🧺 <strong>Servicio:</strong> {tipoServicio}</p>
            <p>⏳ <strong>Estado:</strong> {estado}</p>
            <button onClick={() => onDelete(id)}>Eliminar</button>
        </article>
    );
}