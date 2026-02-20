import { useState, useEffect } from 'react';
import { db } from '../firebase';
import {
    collection,
    onSnapshot,
    addDoc,
    updateDoc,
    doc,
    query,
    orderBy,
    limit,
    increment
} from 'firebase/firestore';

export function useFirestore() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [movements, setMovements] = useState([]);

    // Fetch Products
    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'productos'), (snapshot) => {
            const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProducts(docs);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    // Fetch recent Movements
    useEffect(() => {
        const q = query(collection(db, 'movimientos'), orderBy('fecha', 'desc'), limit(10));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setMovements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return unsubscribe;
    }, []);

    const addMovement = async (movement, currentStock) => {
        // 1. Add movement record
        await addDoc(collection(db, 'movimientos'), movement);

        // 2. Update product stock
        const productRef = doc(db, 'productos', movement.productoId);
        const change = movement.tipo === 'ENTRADA' ? movement.cantidad : -movement.cantidad;
        await updateDoc(productRef, {
            stock: increment(change)
        });
    };

    const addProduct = async (product) => {
        await addDoc(collection(db, 'productos'), {
            ...product,
            stock: Number(product.stock),
            minimo: Number(product.minimo)
        });
    };

    return { products, movements, loading, addMovement, addProduct };
}
