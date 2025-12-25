/** @format */

export default function Sidebar({
	open,
	exportNotes,
	importNotes,
	isDark,
	onAbout,
}) {
	return (
		<>
			{open && <div className="fixed inset-0 bg-black/40 z-40"></div>}

			<div
				className={`fixed top-0 left-0 h-full 
          w-56 sm:w-64 md:w-72 lg:w-80 
          z-50 transform transition-transform duration-500 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          ${
						isDark
							? "bg-gradient-to-r from-[#054c76] via-[#0c192a] to-[#471c3a] text-gray-100"
							: "bg-gradient-to-r from-[#7b9fe8] via-[#e092b3] to-[#e0dba6] text-gray-900"
					}`}
			>
				<div className="p-3 sm:p-5 md:p-6 lg:p-8 flex flex-col gap-3 sm:gap-5 md:gap-6 animate-fadeIn">
					{/* Encabezado */}
					<div className="flex items-center gap-2 sm:gap-3 mb-2">
						<span className="text-lg sm:text-xl md:text-2xl">🗂️</span>
						<h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold">
							Opciones
						</h2>
					</div>

					<hr className="border-white/20 mb-2 sm:mb-4" />

					{/* Exportar */}
					<button
						onClick={exportNotes}
						className={`w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300
              backdrop-blur-md bg-white/20 shadow-md hover:bg-white/30 hover:scale-105 hover:translate-x-1
              ${
								isDark
									? "text-indigo-200 hover:text-indigo-100"
									: "text-indigo-800 hover:text-indigo-900"
							}`}
					>
						📤 Exportar notas
					</button>

					{/* Importar */}
					<label
						className={`w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300
              backdrop-blur-md bg-white/20 shadow-md cursor-pointer hover:bg-white/30 hover:scale-105 hover:translate-x-1
              ${
								isDark
									? "text-green-200 hover:text-green-100"
									: "text-green-800 hover:text-green-900"
							}`}
					>
						📥 Importar notas
						<input
							type="file"
							accept=".json"
							onChange={importNotes}
							className="hidden"
						/>
					</label>

					{/* Acerca de */}
					<button
						onClick={onAbout}
						className={`w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300
              backdrop-blur-md bg-white/20 shadow-md hover:bg-white/30 hover:scale-105 hover:translate-x-1
              ${
								isDark
									? "text-purple-200 hover:text-purple-100"
									: "text-purple-800 hover:text-purple-900"
							}`}
					>
						ℹ️ Acerca de WebNote
					</button>
				</div>
			</div>
		</>
	);
}
