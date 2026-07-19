import { db } from './firebase';
import { collection, getDocs, doc, addDoc, deleteDoc, query, where, setDoc } from 'firebase/firestore';

// 1. CARGA INICIAL: Subir los juegos a Firebase si la colección está vacía
export const seedDatabase = async () => {
  const initialProducts = [
    { title: "Marvel's Spider-Man 2", price: 75000, category: "accion", image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500" },
    { title: "Elden Ring", price: 68000, category: "rpg", image: "https://images.unsplash.com/photo-1651079901750-b08bc6093535?w=500" },
    { title: "God of War Ragnarök", price: 72000, category: "accion", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500" },
    { title: "Horizon Forbidden West", price: 59000, category: "aventura", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500" },
    { title: "Final Fantasy XVI", price: 79000, category: "rpg", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500" }
  ];

  try {
    const productsRef = collection(db, "items");
    const snapshot = await getDocs(productsRef);
    
    if (snapshot.empty) {
      console.log("Cargando juegos iniciales a Firebase...");
      for (const prod of initialProducts) {
        await addDoc(productsRef, prod);
      }
      console.log("¡Carga inicial completada!");
    }
  } catch (error) {
    console.error("Error en carga inicial:", error);
  }
};

// 2. OBTENER JUEGOS
export const getProducts = async (category = null) => {
  try {
    await seedDatabase(); // Verifica y carga si está vacío
    
    const productsRef = collection(db, "items");
    const q = category ? query(productsRef, where("category", "==", category)) : productsRef;
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error al traer productos:", error);
    return [];
  }
};

// 3. AGREGAR JUEGO
export const addProduct = async (newProd) => {
  try {
    const productsRef = collection(db, "items");
    await addDoc(productsRef, { ...newProd, price: Number(newProd.price) });
    window.location.reload();
    return true;
  } catch (error) {
    console.error("Error al añadir:", error);
  }
};

// 4. ELIMINAR JUEGO
export const deleteProductFromCatalog = async (id) => {
  try {
    await deleteDoc(doc(db, "items", id));
    window.location.reload();
    return true;
  } catch (error) {
    console.error("Error al borrar:", error);
  }
};