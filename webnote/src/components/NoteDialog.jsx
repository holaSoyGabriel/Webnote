/** @format */

import { useState, useEffect } from "react";

export default function NoteDialog({
	open,
	onClose,
	onSave,
	editingNote,
	isDark,
}) {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [tagsInput, setTagsInput] = useState("");

	useEffect(() => {
		if (editingNote) {
			setTitle(editingNote.title);
			setContent(editingNote.content);
			setTagsInput((editingNote.tags || []).join(", "));
		} else {
			setTitle("");
			setContent("");
			setTagsInput("");
		}
	}, [editingNote]);

	useEffect(() => {
		if (!open) return;
		const handleKeys = (e) => {
			if (e.key === "Escape") {
				e.preventDefault();
				onClose();
			}
			if (e.ctrlKey && (e.key.toLowerCase() === "s" || e.key === "Enter")) {
				e.preventDefault();
				handleSave();
			}
		};
		window.addEventListener("keydown", handleKeys);
		return () => window.removeEventListener("keydown", handleKeys);
	}, [open, title, content, tagsInput]);

	if (!open) return null;

	const isDisabled = title.trim().length === 0 && content.trim().length === 0;

	const handleSave = () => {
		if (isDisabled) return;
		onSave(
			title.trim(),
			content.trim(),
			tagsInput
				.split(",")
				.map((t) => t.trim())
				.filter(Boolean)
		);
		setTitle("");
		setContent("");
		setTagsInput("");
		onClose();
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 sm:p-6">
			<div
				className={`w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl 
          rounded-xl shadow-2xl p-6 sm:p-8 md:p-10
          transition-all duration-500 ease-in-out
          ${
						isDark
							? "bg-gradient-to-r from-[#054c76] via-[#0c192a] to-[#471c3a] text-gray-100"
							: "bg-gradient-to-r from-[#7b9fe8] via-[#e092b3] to-[#e0dba6] text-gray-900"
					}`}
				style={{ maxHeight: "85vh", overflowY: "auto" }}
			>
				<h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6">
					{editingNote ? "Editar Nota" : "Nueva Nota"}
				</h2>

				{/* Input título */}
				<input
					type="text"
					placeholder="Título"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					className={`w-full mb-4 px-3 sm:px-4 py-2 sm:py-3 rounded-md border text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-indigo-400
            ${
							isDark
								? "bg-[#0c192a] text-gray-100 border-gray-600"
								: "bg-white text-black border-gray-300"
						}`}
				/>

				{/* Textarea contenido */}
				<textarea
					placeholder="Contenido..."
					value={content}
					onChange={(e) => setContent(e.target.value)}
					className={`w-full mb-4 px-3 sm:px-4 py-2 sm:py-3 rounded-md border 
            h-48 sm:h-64 md:h-80 lg:h-96 
            text-base sm:text-lg leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-400
            ${
							isDark
								? "bg-[#0c192a] text-gray-100 border-gray-600"
								: "bg-white text-black border-gray-300"
						}`}
				/>

				{/* Input etiquetas */}
				<input
					type="text"
					placeholder="Etiquetas (separadas por comas)"
					value={tagsInput}
					onChange={(e) => setTagsInput(e.target.value)}
					className={`w-full mb-6 px-3 sm:px-4 py-2 sm:py-3 rounded-md border text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-indigo-400
            ${
							isDark
								? "bg-[#0c192a] text-gray-100 border-gray-600"
								: "bg-white text-black border-gray-300"
						}`}
				/>

				{/* Botones */}
				<div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
					<button
						onClick={onClose}
						className="px-4 sm:px-5 py-2 sm:py-3 rounded-md bg-gray-400 text-white text-base sm:text-lg
              transition-transform duration-300 ease-in-out
              hover:scale-105 hover:-rotate-1 hover:bg-gray-500 hover:shadow-[0_0_8px_#9ca3af]"
					>
						Cancelar
					</button>

					<button
						disabled={isDisabled}
						onClick={handleSave}
						className={`px-4 sm:px-5 py-2 sm:py-3 rounded-md text-base sm:text-lg text-white transition-transform duration-300 ease-in-out
              ${
								isDisabled
									? "bg-indigo-300 cursor-not-allowed opacity-50"
									: "bg-indigo-600 hover:scale-105 hover:rotate-1 hover:bg-indigo-700 hover:shadow-[0_0_8px_#6366f1]"
							}`}
					>
						Guardar
					</button>
				</div>
			</div>
		</div>
	);
}
