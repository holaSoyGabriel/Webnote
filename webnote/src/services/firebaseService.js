/** @format */

import { initializeApp } from "firebase/app";
import {
	getFirestore,
	collection,
	getDocs,
	setDoc,
	doc,
} from "firebase/firestore";

// ✅ Configuración de Firebase (la que me diste)
const firebaseConfig = {
	apiKey: "AIzaSyATTj4cQCJZEln5xhKqOXnsB72bbvhgGGA",
	authDomain: "webnote-dda9b.firebaseapp.com",
	projectId: "webnote-dda9b",
	storageBucket: "webnote-dda9b.appspot.com", // ✅ CORREGIDO
	messagingSenderId: "371925259674",
	appId: "1:371925259674:web:bdfbf602dee790ced81623",
};

// ✅ Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ Colección de notas
const NOTES = collection(db, "notes");

// ✅ Obtener notas desde Firebase
export async function fetchNotesFromFirebase() {
	try {
		const snapshot = await getDocs(NOTES);
		return snapshot.docs.map((d) => d.data());
	} catch (err) {
		console.error("Error al leer Firebase:", err);
		return [];
	}
}

// ✅ Guardar notas en Firebase
export async function saveNotesToFirebase(notes) {
	try {
		for (const note of notes) {
			await setDoc(doc(db, "notes", note.id), note);
		}
	} catch (err) {
		console.error("Error al guardar en Firebase:", err);
	}
}
