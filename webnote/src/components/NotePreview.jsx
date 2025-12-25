/** @format */

export default function NotePreview({ note, onClose, onEdit, isDark }) {
	if (!note) return null;

	const createdDate = new Date(note.createdAt).toLocaleDateString("es-VE", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});

	const updatedDate = new Date(note.updatedAt).toLocaleDateString("es-VE", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
			<div
				className={`w-full max-w-lg sm:max-w-2xl rounded-xl p-6
          transition-all duration-500 ease-in-out
          ${
						isDark
							? "bg-[#0c192a] text-gray-100 border border-indigo-400 shadow-[0_0_12px_#6366f1]"
							: "bg-white text-gray-900 border border-indigo-300 shadow-[0_0_12px_#818cf8]"
					}`}
				style={{ maxHeight: "80vh" }}
			>
				{/* Encabezado enriquecido */}
				<div className="flex items-center justify-between mb-4">
					<div>
						<h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
							<span className="text-2xl">📖</span> Vista previa de la nota
						</h2>
						<p className="text-sm opacity-70 italic">
							Relee el pulso de tus pensamientos
						</p>
					</div>

					{/* Botón cerrar */}
					<button
						onClick={onClose}
						className="text-sm px-3 py-1 rounded-md bg-red-500 text-white
              transition-transform duration-300 ease-in-out
              hover:scale-105 hover:-rotate-1 hover:bg-red-600 hover:shadow-[0_0_8px_#ef4444]"
					>
						Cerrar
					</button>
				</div>

				{/* Título */}
				<h3 className="text-lg sm:text-xl font-semibold mb-2">{note.title}</h3>

				{/* Fechas */}
				<p className="text-xs opacity-70 mb-1">Creada el {createdDate}</p>
				{note.updatedAt !== note.createdAt && (
					<p className="text-xs opacity-70 mb-2">
						Última modificación: {updatedDate}
					</p>
				)}

				{/* Contenido con scroll interno */}
				<div
					className="mb-6 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-transparent
            dark:scrollbar-thumb-indigo-600"
					style={{ maxHeight: "50vh" }}
				>
					<p className="whitespace-pre-wrap">{note.content}</p>
				</div>

				{/* Etiquetas */}
				{note.tags?.length > 0 && (
					<div className="flex gap-2 flex-wrap mb-4">
						{note.tags.map((tag, i) => (
							<span
								key={i}
								className={`text-xs px-2 py-1 rounded-full
                  ${
										isDark
											? "bg-indigo-900 text-indigo-200"
											: "bg-indigo-100 text-indigo-700"
									}`}
							>
								#{tag}
							</span>
						))}
					</div>
				)}

				{/* Botón Editar */}
				<div className="flex justify-end gap-3">
					<button
						onClick={onEdit}
						className="px-4 py-2 rounded-md bg-indigo-600 text-white
              transition-transform duration-300 ease-in-out
              hover:scale-105 hover:rotate-1 hover:bg-indigo-700 hover:shadow-[0_0_8px_#6366f1]"
					>
						Editar
					</button>
				</div>
			</div>
		</div>
	);
}
