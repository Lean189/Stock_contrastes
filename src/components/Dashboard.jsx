import React, { useState } from 'react';
import { Package, LogOut, Plus, History } from 'lucide-react';
import InventoryList from './InventoryList';
import MovementModal from './MovementModal';
import { useFirestore } from '../hooks/useFirestore';

export default function Dashboard({ shift, onLogout }) {
    const { products, movements, loading, addMovement, addProduct } = useFirestore();
    const [modalType, setModalType] = useState(null); // 'ENTRADA', 'SALIDA', or 'NUEVO'
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleOpenModal = (product, type) => {
        setSelectedProduct(product);
        setModalType(type);
    };

    const handleSaveMovement = async (movement) => {
        try {
            await addMovement({ ...movement, turno: shift }, selectedProduct.stock);
            setModalType(null);
        } catch (error) {
            alert('Error al guardar: ' + error.message);
        }
    };

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        const nombre = prompt('Nombre del producto:');
        const presentacion = prompt('Presentación (ej: Frasco 50ml):');
        const stock = prompt('Stock inicial:');
        const minimo = prompt('Stock mínimo para alerta:');

        if (nombre && presentacion) {
            await addProduct({ nombre, presentacion, stock, minimo });
        }
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Stock de Contrastes</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Turno: <strong>{shift}</strong></p>
                </div>
                <button className="btn btn-outline" onClick={onLogout}>
                    <LogOut size={18} /> Salir
                </button>
            </header>

            <div className="grid">
                <section className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Package size={20} color="var(--primary)" /> Inventario Actual
                        </h2>
                        <button className="btn btn-primary" onClick={handleCreateProduct}>
                            <Plus size={18} /> Nuevo Producto
                        </button>
                    </div>

                    {loading ? <p>Cargando datos...</p> : (
                        <InventoryList products={products} onAction={handleOpenModal} />
                    )}
                </section>

                <section className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <History size={20} color="var(--primary)" /> Últimos Movimientos
                    </h2>
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                        {movements.length === 0 ? (
                            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                                No hay movimientos registrados.
                            </div>
                        ) : (
                            <table style={{ width: '100%', fontSize: '0.875rem' }}>
                                <tbody>
                                    {movements.map(m => (
                                        <tr key={m.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '0.5rem 0' }}>
                                                <span style={{ color: m.tipo === 'ENTRADA' ? 'var(--success)' : 'var(--error)', fontWeight: 700 }}>
                                                    {m.tipo === 'ENTRADA' ? '+' : '-'}{m.cantidad}
                                                </span>
                                            </td>
                                            <td style={{ padding: '0.5rem 0' }}>{products.find(p => p.id === m.productoId)?.nombre || 'S/N'}</td>
                                            <td style={{ padding: '0.5rem 0', color: 'var(--text-muted)' }}>{m.turno}</td>
                                            <td style={{ padding: '0.5rem 0', textAlign: 'right', color: 'var(--text-muted)' }}>
                                                {m.fecha?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>
            </div>

            {modalType && modalType !== 'NUEVO' && (
                <MovementModal
                    product={selectedProduct}
                    type={modalType}
                    onClose={() => setModalType(null)}
                    onSave={handleSaveMovement}
                />
            )}
        </div>
    );
}
