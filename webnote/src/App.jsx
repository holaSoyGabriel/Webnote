/** @format */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NoteDialog from "./components/NoteDialog";
import NoteLine from "./components/NoteLine";
import NotePreview from "./components/NotePreview";
import Hero from "./components/Hero";
import Sidebar from "./components/Sidebar";
import AboutPage from "./pages/AboutPage";
import { useTheme } from "./hooks/useTheme";
import { useNotes } from "./hooks/useNotes";
import Swal from "sweetalert2";

import {
	DndContext,
	closestCenter,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import "./index.css";

export default function App() {
	const {
		notes,
		addNote,
		updateNote,
		deleteNote,
		togglePin,
		advancedFilterNotes,
		reorderNotes,
	} = useNotes();

	const [search, setSearch] = useState("");
	const [dialogOpen, setDialogOpen] = useState(false);
	const [editingNote, setEditingNote] = useState(null);
	const { isDark, toggleTheme } = useTheme();
	const [previewNote, setPreviewNote] = useState(null);

	const [tag, setTag] = useState("");
	const [fromDate, setFromDate] = useState(null);
	const [toDate, setToDate] = useState(null);

	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [showAbout, setShowAbout] = useState(false);

	const [showTitleFilter, setShowTitleFilter] = useState(false);
	const [showTagFilter, setShowTagFilter] = useState(false);
	const [showDateFilter, setShowDateFilter] = useState(false);

	const filteredNotes = advancedFilterNotes({
		search,
		tag,
		pinned: null,
		fromDate,
		toDate,
	});

	const handleSave = (title, content, tags) => {
		if (editingNote) {
			updateNote(editingNote.id, title, content, tags);
		} else {
			addNote(title, content, tags);
		}
		setDialogOpen(false);
		setEditingNote(null);
		setSearch("");
	};

	// DnD sensors
	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor)
	);

	const handleDragEnd = (event) => {
		const { active, over } = event;
		if (!over) return;
		if (active.id !== over.id) {
			const oldIndex = filteredNotes.findIndex((n) => n.id === active.id);
			const newIndex = filteredNotes.findIndex((n) => n.id === over.id);
			if (oldIndex !== -1 && newIndex !== -1) reorderNotes(oldIndex, newIndex);
		}
	};

	// Global shortcuts
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.ctrlKey && e.key.toLowerCase() === "n") {
				e.preventDefault();
				setEditingNote(null);
				setDialogOpen(true);
			}
			if (e.key === "Escape") {
				if (dialogOpen) {
					setDialogOpen(false);
					setEditingNote(null);
				}
				if (showAbout) setShowAbout(false);
				if (sidebarOpen) setSidebarOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [dialogOpen, showAbout, sidebarOpen]);

	// Utils
	function toBase64(str) {
		return btoa(unescape(encodeURIComponent(str)));
	}
	function fromBase64(str) {
		return decodeURIComponent(escape(atob(str)));
	}
	async function generateChecksum(data) {
		const encoder = new TextEncoder();
		const encoded = encoder.encode(data);
		const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
		const hashArray = Array.from(new Uint8Array(hashBuffer));
		return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
	}

	// Export with SweetAlert2 validation
	const exportNotes = async () => {
		if (!notes || notes.length === 0) {
			Swal.fire({
				icon: "warning",
				title: "Oops...",
				text: "No hay ninguna nota registrada.",
				confirmButtonColor: "#6366f1",
			});
			return;
		}

		const payload = {
			webnote_version: "1.0.0",
			exported_at: new Date().toISOString(),
			signature: "WebNote by Angel",
			notes,
		};

		const jsonStr = JSON.stringify(payload);
		const checksum = await generateChecksum(jsonStr);
		const finalPayload = { ...payload, checksum };
		const finalStr = JSON.stringify(finalPayload, null, 2);
		const base64 = toBase64(finalStr);

		const blob = new Blob([base64], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "webnote_backup.json";
		link.click();
		URL.revokeObjectURL(url);

		Swal.fire({
			icon: "success",
			title: "¡Exportación completa!",
			text: "Tus notas se han exportado correctamente.",
			confirmButtonColor: "#6366f1",
		});
	};

	// Import with SweetAlert2 feedback
	const importNotes = (event) => {
		const file = event.target.files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = async (e) => {
			try {
				const base64 = e.target.result;
				const jsonStr = fromBase64(base64);
				const data = JSON.parse(jsonStr);

				if (data.signature !== "WebNote by Angel") {
					Swal.fire({
						icon: "error",
						title: "Archivo inválido",
						text: "El archivo no pertenece a WebNote.",
						confirmButtonColor: "#6366f1",
					});
					return;
				}

				const payloadWithoutChecksum = {
					webnote_version: data.webnote_version,
					exported_at: data.exported_at,
					signature: data.signature,
					notes: data.notes,
				};
				const verifyStr = JSON.stringify(payloadWithoutChecksum);
				const verifyChecksum = await generateChecksum(verifyStr);

				if (verifyChecksum !== data.checksum) {
					Swal.fire({
						icon: "error",
						title: "Archivo corrupto",
						text: "El archivo fue modificado o está dañado.",
						confirmButtonColor: "#6366f1",
					});
					return;
				}

				localStorage.setItem("webnote-data", JSON.stringify(data.notes));
				Swal.fire({
					icon: "success",
					title: "¡Importación completa!",
					text: "Tus notas se han importado correctamente.",
					confirmButtonColor: "#6366f1",
				}).then(() => window.location.reload());
			} catch (error) {
				Swal.fire({
					icon: "error",
					title: "Error",
					text: "No se pudo leer el archivo JSON.",
					confirmButtonColor: "#6366f1",
				});
			}
		};
		reader.readAsText(file);
	};

	return (
		<div
			className={`min-h-screen flex flex-col transition-all duration-500 ease-in-out
        ${
					isDark
						? "bg-gradient-to-r from-[#054c76] via-[#0c192a] to-[#471c3a] text-gray-100"
						: "bg-gradient-to-r from-[#7b9fe8] via-[#e092b3] to-[#e0dba6] text-gray-900"
				}`}
		>
			{/* Header con filtros */}
			<Header
				hasNotes={filteredNotes.length > 0}
				showTitleFilter={showTitleFilter}
				setShowTitleFilter={setShowTitleFilter}
				showTagFilter={showTagFilter}
				setShowTagFilter={setShowTagFilter}
				showDateFilter={showDateFilter}
				setShowDateFilter={setShowDateFilter}
				search={search}
				setSearch={setSearch}
				tag={tag}
				setTag={setTag}
				fromDate={fromDate}
				setFromDate={setFromDate}
				toDate={toDate}
				setToDate={setToDate}
				isDark={isDark}
			/>

			{/* Contenido */}
			<main className="flex-1 container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10">
				{filteredNotes.length === 0 ? (
					<Hero onCreate={() => setDialogOpen(true)} isDark={isDark} />
				) : (
					<>
						<h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6">
							📝 Tus notas ({filteredNotes.length})
						</h2>

						<DndContext
							sensors={sensors}
							collisionDetection={closestCenter}
							onDragEnd={handleDragEnd}
						>
							<SortableContext
								items={filteredNotes.map((n) => n.id)}
								strategy={verticalListSortingStrategy}
							>
								<div className="flex flex-col gap-3">
									{filteredNotes.map((note) => (
										<NoteLine
											key={note.id}
											note={note}
											onEdit={() => {
												setEditingNote(note);
												setDialogOpen(true);
											}}
											onDelete={() => deleteNote(note.id)}
											onPin={() => togglePin(note.id)}
											onPreview={() => setPreviewNote(note)}
											isDark={isDark}
											draggableId={note.id}
										/>
									))}
								</div>
							</SortableContext>
						</DndContext>
					</>
				)}
			</main>

			{/* Botón flotante: Nueva Nota (responsive) */}
			<button
				onClick={() => {
					setEditingNote(null);
					setDialogOpen(true);
				}}
				className={`fixed bottom-24 sm:bottom-28 right-4 sm:right-6 z-[60]
          flex items-center justify-center rounded-full shadow-lg transition-all duration-300
          ${
						isDark
							? "bg-indigo-700 hover:bg-indigo-600 text-white"
							: "bg-indigo-600 hover:bg-indigo-700 text-white"
					}
          sm:px-4 sm:py-3`}
				aria-label="Crear nueva nota"
			>
				<span className="sm:hidden text-2xl leading-none">➕</span>
				<span className="hidden sm:inline text-sm md:text-base font-medium">
					+ Nueva Nota
				</span>
			</button>

			{/* Botón hamburguesa flotante (responsive) */}
			<button
				className={`fixed bottom-6 left-4 sm:left-6 z-[60]
          p-2 sm:p-3 md:p-4 rounded-full border transition-all duration-300
          ${
						isDark
							? "bg-white/5 border-white/20 hover:bg-white/10"
							: "bg-black/5 border-black/20 hover:bg-black/10"
					}
          shadow-sm backdrop-blur-sm`}
				type="button"
				onClick={() => setSidebarOpen(!sidebarOpen)}
				aria-label="Abrir/cerrar opciones"
			>
				<span
					className={`hamburger hamburger--slider scale-75 sm:scale-90 md:scale-100 ${
						sidebarOpen ? "is-active" : ""
					}`}
				>
					<span className="hamburger-box">
						<span className="hamburger-inner"></span>
					</span>
				</span>
			</button>

			{/* Botón flotante de cambio de tema */}
			<button
				onClick={toggleTheme}
				className={`fixed bottom-6 right-4 sm:right-6 z-[60]
          w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-500 ease-in-out
          ${
						isDark
							? "bg-indigo-900 text-yellow-300 hover:bg-indigo-700"
							: "bg-yellow-400 text-white hover:bg-yellow-500"
					}`}
				title="Cambiar tema"
				aria-label="Cambiar tema"
			>
				{isDark ? "🌙" : "☀️"}
			</button>

			{/* Modal de edición */}
			<NoteDialog
				open={dialogOpen}
				onClose={() => {
					setDialogOpen(false);
					setEditingNote(null);
				}}
				onSave={handleSave}
				editingNote={editingNote}
				isDark={isDark}
			/>

			{/* Preview de nota */}
			<NotePreview
				note={previewNote}
				onClose={() => setPreviewNote(null)}
				onEdit={() => {
					setEditingNote(previewNote);
					setDialogOpen(true);
					setPreviewNote(null);
				}}
				isDark={isDark}
			/>

			{/* Overlay para Sidebar */}
			{sidebarOpen && (
				<div
					className="fixed inset-0 bg-black/40 z-[40]"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			{/* Sidebar */}
			<Sidebar
				open={sidebarOpen}
				exportNotes={exportNotes}
				importNotes={importNotes}
				isDark={isDark}
				onAbout={() => {
					setSidebarOpen(false);
					setShowAbout(true);
				}}
			/>

			{/* Modal AboutPage (responsive, con scroll interno) */}
			{showAbout && (
				<div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
					<div className="relative max-w-3xl w-full max-h-[85vh] overflow-y-auto">
						<AboutPage isDark={isDark} onClose={() => setShowAbout(false)} />
					</div>
				</div>
			)}

			<Footer isDark={isDark} />
		</div>
	);
}
