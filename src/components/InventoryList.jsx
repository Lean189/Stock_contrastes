import React from 'react';
import { PlusCircle, MinusCircle } from 'lucide-react';

export default function InventoryList({ products, onAction }) {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                        <th style={{ padding: '1rem' }}>Producto</th>
                        <th style={{ padding: '1rem' }}>Stock</th>
                        <th style={{ padding: '1rem' }}>Estado</th>
                        <th style={{ padding: '1rem', textAlign: 'right' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length === 0 ? (
                        <tr>
                            <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                No hay productos en el inventario. Haz clic en "Nuevo Producto" para comenzar.
                            </td>
                        </tr>
                    ) : (
                        products.map((item) => {
                            const isLow = Number(item.stock) <= Number(item.minimo);
                            return (
                                <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: 600 }}>{item.nombre}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{item.presentacion}</div>
                                    </td>
                                    <td style={{ padding: '1rem', fontSize: '1.25rem', fontWeight: 700 }}>{item.stock}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className={`status-badge ${isLow ? 'status-low' : 'status-ok'}`}>
                                            {isLow ? 'Stock Bajo' : 'Normal'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                className="btn btn-outline"
                                                style={{ padding: '0.25rem' }}
                                                title="Agregar"
                                                onClick={() => onAction(item, 'ENTRADA')}
                                            >
                                                <PlusCircle size={20} color="var(--success)" />
                                            </button>
                                            <button
                                                className="btn btn-outline"
                                                style={{ padding: '0.25rem' }}
                                                title="Retirar"
                                                onClick={() => onAction(item, 'SALIDA')}
                                            >
                                                <MinusCircle size={20} color="var(--error)" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}
