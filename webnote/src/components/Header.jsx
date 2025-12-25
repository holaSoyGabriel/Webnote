/** @format */

export default function Header({
	hasNotes,
	notesCount,
	showTitleFilter,
	setShowTitleFilter,
	showTagFilter,
	setShowTagFilter,
	showDateFilter,
	setShowDateFilter,
	search,
	setSearch,
	tag,
	setTag,
	fromDate,
	setFromDate,
	toDate,
	setToDate,
	isDark,
}) {
	return (
		<header
			className={`w-full px-6 py-4 shadow-md flex flex-col gap-4
        transition-all duration-500 ease-in-out backdrop-blur-md
        ${
					isDark
						? "bg-white/5 text-gray-100 border-b border-white/10"
						: "bg-black/5 text-gray-900 border-b border-black/10"
				}`}
		>
			{/* Barra superior */}
			<div className="flex justify-between items-center">
				<h1 className="text-3xl sm:text-4xl font-extrabold drop-shadow-md animate-[fadeIn_800ms_ease-out]">
					WebNote ✨
				</h1>
				{hasNotes && (
					<span className="text-sm px-3 py-1 rounded-full bg-white/10">
						Notas activas: {notesCount}
					</span>
				)}
			</div>

			{/* Checkboxes de filtros */}
			{hasNotes && (
				<div className="flex flex-wrap items-center gap-4 text-sm font-medium animate-[fadeIn_600ms_ease-out]">
					<label className="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							checked={showTitleFilter}
							onChange={(e) => setShowTitleFilter(e.target.checked)}
						/>
						Buscar por título
					</label>

					<label className="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							checked={showTagFilter}
							onChange={(e) => setShowTagFilter(e.target.checked)}
						/>
						Filtrar por etiquetas
					</label>

					<label className="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							checked={showDateFilter}
							onChange={(e) => setShowDateFilter(e.target.checked)}
						/>
						Filtrar por fecha
					</label>
				</div>
			)}

			{/* Inputs dinámicos */}
			{hasNotes && (showTitleFilter || showTagFilter || showDateFilter) && (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2 animate-[fadeIn_600ms_ease-out]">
					{showTitleFilter && (
						<input
							type="text"
							placeholder="Buscar por título..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className={`px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-indigo-400
                ${
									isDark
										? "bg-[#0c192a] text-gray-100 border-gray-600"
										: "bg-white text-black border-gray-300"
								}`}
						/>
					)}

					{showTagFilter && (
						<input
							type="text"
							placeholder="Etiqueta (#Trabajo)"
							value={tag}
							onChange={(e) => setTag(e.target.value)}
							className={`px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-indigo-400
                ${
									isDark
										? "bg-[#0c192a] text-gray-100 border-gray-600"
										: "bg-white text-black border-gray-300"
								}`}
						/>
					)}

					{showDateFilter && (
						<>
							<input
								type="date"
								value={
									fromDate ? new Date(fromDate).toISOString().split("T")[0] : ""
								}
								onChange={(e) =>
									setFromDate(
										e.target.value ? new Date(e.target.value).getTime() : null
									)
								}
								className={`px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-indigo-400
                  ${
										isDark
											? "bg-[#0c192a] text-gray-100 border-gray-600"
											: "bg-white text-black border-gray-300"
									}`}
							/>

							<input
								type="date"
								value={
									toDate ? new Date(toDate).toISOString().split("T")[0] : ""
								}
								onChange={(e) =>
									setToDate(
										e.target.value ? new Date(e.target.value).getTime() : null
									)
								}
								className={`px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-indigo-400
                  ${
										isDark
											? "bg-[#0c192a] text-gray-100 border-gray-600"
											: "bg-white text-black border-gray-300"
									}`}
							/>
						</>
					)}
				</div>
			)}

			{/* Keyframes inline */}
			<style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
		</header>
	);
}
