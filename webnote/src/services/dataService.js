/** @format */

import { fetchNotesFromFirebase, saveNotesToFirebase } from "./firebaseService";

// ✅ Clave única para WebNote
const STORAGE_KEY = "webnote-data";

/* -------------------------------------------------------
   ✅ Cargar notas (offline-first)
   1. Intenta localStorage
   2. Si está vacío → intenta Firebase
   3. Si Firebase tiene datos → los guarda localmente
------------------------------------------------------- */
export async function loadNotes() {
	try {
		// ✅ 1. Intentar cargar desde localStorage
		const raw = localStorage.getItem(STORAGE_KEY);
		const local = raw ? JSON.parse(raw) : [];

		if (Array.isArray(local) && local.length > 0) {
			return local; // ✅ Notas locales válidas
		}

		// ✅ 2. Si no hay locales, intentar Firebase
		const remote = await fetchNotesFromFirebase();

		if (Array.isArray(remote) && remote.length > 0) {
			// ✅ Guardar copia local para offline
			localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
			return remote;
		}

		// ✅ 3. Si no hay nada en Firebase, devolver vacío
		return [];
	} catch (err) {
		console.error("Error cargando notas:", err);
		return [];
	}
}

/* -------------------------------------------------------
   ✅ Guardar notas
   - Siempre guarda en localStorage
   - Intenta guardar en Firebase (sin romper la app)
------------------------------------------------------- */
export async function saveNotes(notes) {
	// ✅ Guardar localmente
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
	} catch (err) {
		console.error("Error guardando localmente:", err);
	}

	// ✅ Guardar en Firebase (si falla, no rompe nada)
	try {
		await saveNotesToFirebase(notes);
	} catch (err) {
		console.error("Error guardando en Firebase:", err);
	}
}

/* -------------------------------------------------------
   ✅ API futura (placeholder)
   - Aquí luego conectarás tu backend real
------------------------------------------------------- */
export const api = {
	async sync(notes) {
		return true;
	},

	async fetchFromServer() {
		return null;
	},
};
