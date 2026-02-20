import React, { useState } from 'react';
import { LogIn } from 'lucide-react';

const SHIFTS = [
    'Mañana',
    'Tarde',
    'Noche',
    'SADOFE Día',
    'SADOFE Noche'
];

export default function Login({ onLogin }) {
    const [selectedShift, setSelectedShift] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedShift && password === '1234') { // Contraseña genérica para el demo
            onLogin(selectedShift);
        } else {
            alert('Contraseña incorrecta o turno no seleccionado');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <form className="card" style={{ width: '400px' }} onSubmit={handleSubmit}>
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Control de Stock</h2>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Turno</label>
                    <select
                        className="btn btn-outline"
                        style={{ width: '100%', padding: '0.75rem' }}
                        value={selectedShift}
                        onChange={(e) => setSelectedShift(e.target.value)}
                    >
                        <option value="">Seleccione un turno</option>
                        {SHIFTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Contraseña</label>
                    <input
                        type="password"
                        className="btn btn-outline"
                        style={{ width: '100%', padding: '0.75rem' }}
                        placeholder="Ingrese la contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <LogIn size={20} /> Entrar
                </button>
            </form>
        </div>
    );
}
