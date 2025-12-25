/** @format */

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Swal from "sweetalert2";

export default function NoteLine({
	note,
	onEdit,
	onDelete,
	onPin,
	onPreview,
	isDark,
	draggableId,
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({ id: draggableId });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	const date = new Date(note.createdAt).toLocaleDateString("es-VE", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});

	const handleDelete = () => {
		Swal.fire({
			title: "¿Eliminar esta nota?",
			text: "Esta acción no se puede deshacer.",
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#d33",
			cancelButtonColor: isDark ? "#555" : "#aaa",
			confirmButtonText: "Sí, eliminar",
			cancelButtonText: "Cancelar",
			background: isDark ? "#0c192a" : "#fff",
			color: isDark ? "#f0f0f0" : "#333",
		}).then((result) => {
			if (result.isConfirmed) {
				onDelete();
				Swal.fire({
					title: "Eliminada",
					text: "La nota ha sido eliminada.",
					icon: "success",
					timer: 1500,
					showConfirmButton: false,
					background: isDark ? "#0c192a" : "#fff",
					color: isDark ? "#f0f0f0" : "#333",
				});
			}
		});
	};

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={`animate-fadeIn flex flex-col sm:flex-row sm:items-center sm:justify-between 
        px-4 py-3 rounded-md shadow-sm mb-2
        transition-all duration-500 ease-in-out
        ${
					isDark
						? "bg-[#0c192a] text-gray-100 border border-gray-700 hover:bg-gradient-to-r hover:from-[#132c46] hover:to-[#1f3a5c] hover:shadow-[0_0_12px_#4f46e5]"
						: "bg-white text-gray-900 border border-gray-300 hover:bg-gradient-to-r hover:from-[#fdfdfd] hover:to-[#f0f0f0] hover:shadow-[0_0_12px_#818cf8]"
				}`}
		>
			{/* Contenido clickeable */}
			<div
				className="flex-1 flex flex-col gap-1 cursor-pointer"
				onClick={onPreview}
			>
				<h3 className="font-semibold text-base sm:text-lg">{note.title}</h3>
				<p className="text-sm opacity-80 truncate max-w-full sm:max-w-xs">
					{note.content}
				</p>
				<span className="text-xs opacity-60">{date}</span>

				{note.tags?.length > 0 && (
					<div className="flex gap-2 mt-1 flex-wrap">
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
			</div>

			{/* Botones + handle */}
			<div className="flex gap-3 mt-3 sm:mt-0 sm:ml-4 items-center justify-end">
				<button
					onClick={onEdit}
					title="Editar"
					className="px-3 py-1 rounded-md transition-transform duration-300 ease-in-out
            hover:scale-105 hover:rotate-1 hover:shadow-[0_0_8px_#6366f1]"
				>
					✏️
				</button>
				<button
					onClick={handleDelete}
					title="Eliminar"
					className="px-3 py-1 rounded-md transition-transform duration-300 ease-in-out
            hover:scale-105 hover:-rotate-1 hover:shadow-[0_0_8px_#ef4444]"
				>
					❌
				</button>
				<button
					onClick={onPin}
					title="Fijar"
					className="px-3 py-1 rounded-md transition-transform duration-300 ease-in-out
            hover:scale-105 hover:rotate-1 hover:shadow-[0_0_8px_#facc15]"
				>
					📌
				</button>

				{/* Handle de arrastre con glow + pulse */}
				<span
					{...attributes}
					{...listeners}
					className={`cursor-grab active:cursor-grabbing select-none px-2
            transition-all duration-300 animate-pulseGlow
            ${
							isDark
								? "text-indigo-300 hover:text-indigo-400 hover:shadow-[0_0_8px_#6366f1]"
								: "text-indigo-600 hover:text-indigo-700 hover:shadow-[0_0_8px_#818cf8]"
						}`}
					title="Arrastrar para reordenar"
				>
					⠿
				</span>
			</div>
		</div>
	);
}
