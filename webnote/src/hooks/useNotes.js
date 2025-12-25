/** @format */

import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { loadNotes, saveNotes } from "../services/dataService";

export function useNotes() {
	// ✅ Cargar notas SINCRÓNICAMENTE al iniciar
	const [notes, setNotes] = useState(() => {
		const raw = localStorage.getItem("webnote-data");
		if (!raw) return [];
		try {
			const data = JSON.parse(raw);
			return Array.isArray(data) ? data : [];
		} catch {
			return [];
		}
	});

	// ✅ Guardar automáticamente cuando cambian
	useEffect(() => {
		saveNotes(notes);
	}, [notes]);

	/* -------------------------------------------------------
       ✅ Validación centralizada
    ------------------------------------------------------- */
	const isNoteEmpty = (title, content) => {
		const t = title?.trim();
		const c = content?.trim();
		return (!t || t.length === 0) && (!c || c.length === 0);
	};

	/* -------------------------------------------------------
       ✅ CRUD
    ------------------------------------------------------- */

	const addNote = (title, content, tags = []) => {
		// ✅ Evitar notas vacías
		if (isNoteEmpty(title, content)) {
			console.warn("Nota vacía, no se guarda.");
			return;
		}

		const now = Date.now();
		setNotes((prev) => [
			...prev,
			{
				id: uuid(),
				title: title.trim(),
				content: content.trim(),
				tags,
				pinned: false,
				createdAt: now,
				updatedAt: now,
			},
		]);
	};

	const updateNote = (id, title, content, tags) => {
		// ✅ Evitar actualizar a nota vacía
		if (isNoteEmpty(title, content)) {
			console.warn("Actualización inválida: nota vacía.");
			return;
		}

		const now = Date.now();
		setNotes((prev) =>
			prev.map((n) =>
				n.id === id
					? {
							...n,
							title: title.trim(),
							content: content.trim(),
							tags: tags ?? n.tags,
							updatedAt: now,
					  }
					: n
			)
		);
	};

	const deleteNote = (id) => {
		setNotes((prev) => prev.filter((n) => n.id !== id));
	};

	const togglePin = (id) => {
		setNotes((prev) =>
			prev.map((n) =>
				n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
			)
		);
	};

	/* -------------------------------------------------------
       ✅ Filtros avanzados
    ------------------------------------------------------- */

	const advancedFilterNotes = ({
		search = "",
		tag = "",
		pinned = null,
		fromDate = null,
		toDate = null,
	}) =>
		notes.filter((n) => {
			const s = search.toLowerCase();

			const matchesText =
				n.title.toLowerCase().includes(s) ||
				n.content.toLowerCase().includes(s);

			const matchesTag = tag
				? (n.tags || []).some((t) => t.toLowerCase() === tag.toLowerCase())
				: true;

			const matchesPinned = pinned === null ? true : n.pinned === pinned;

			const matchesDate =
				(!fromDate || n.createdAt >= fromDate) &&
				(!toDate || n.createdAt <= toDate);

			return matchesText && matchesTag && matchesPinned && matchesDate;
		});

	/* -------------------------------------------------------
       ✅ Reordenar (drag & drop)
    ------------------------------------------------------- */

	const reorderNotes = (startIndex, endIndex) => {
		setNotes((prev) => {
			const result = Array.from(prev);
			const [removed] = result.splice(startIndex, 1);
			result.splice(endIndex, 0, removed);
			return result;
		});
	};

	return {
		notes,
		addNote,
		updateNote,
		deleteNote,
		togglePin,
		advancedFilterNotes,
		reorderNotes,
	};
}
