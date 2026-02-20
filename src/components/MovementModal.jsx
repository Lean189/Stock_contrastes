import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

export default function MovementModal({ product, type, onClose, onSave }) {
    const [cantidad, setCantidad] = useState(1);
    const [motivo, setMotivo] = useState('');

    if (!product) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            productoId: product.id,
            tipo: type,
            cantidad: Number(cantidad),
            motivo: motivo || (type === 'ENTRADA' ? 'Reposición' : 'Uso en estudio'),
            fecha: new Date(),
        });
        onClose();
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{ width: '450px', position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <X size={24} color="var(--text-muted)" />
                </button>

                <h2 style={{ marginBottom: '1rem' }}>
                    {type === 'ENTRADA' ? 'Registrar Ingreso' : 'Registrar Salida'}
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Producto: <strong>{product.nombre}</strong> ({product.presentacion})
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Cantidad</label>
                        <input
                            type="number"
                            className="btn btn-outline"
                            style={{ width: '100%', padding: '0.75rem' }}
                            min="1"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Motivo (Opcional)</label>
                        <input
                            type="text"
                            className="btn btn-outline"
                            style={{ width: '100%', padding: '0.75rem' }}
                            placeholder={type === 'ENTRADA' ? 'Ej: Compra, Devolución' : 'Ej: Paciente Pérez, Descarte'}
                            value={motivo}
                            onChange={(e) => setMotivo(e.target.value)}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="button" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                            <Save size={18} /> Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
