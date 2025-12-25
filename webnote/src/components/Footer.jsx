/** @format */

export default function Footer({ isDark }) {
	return (
		<footer
			className={`w-full text-center px-4 py-6 mt-auto
        transition-all duration-500 ease-in-out
        ${
					isDark
						? "bg-gradient-to-r from-[#054c76] via-[#0c192a] to-[#471c3a] text-gray-100"
						: "bg-gradient-to-r from-[#7b9fe8] via-[#e092b3] to-[#e0dba6] text-gray-900"
				}`}
		>
			<p className="text-sm sm:text-base font-medium opacity-90">
				© {new Date().getFullYear()} WebNote ✨ — Organiza tus ideas en
				cualquier lugar
			</p>

			{/* Mini-navbar en el footer */}
			<div className="flex flex-wrap justify-center gap-6 mt-3 text-xs sm:text-sm font-medium">
				<a
					href="#"
					className="hover:underline transition-colors duration-100 hover:text-indigo-400"
				>
					Privacidad
				</a>
				<a
					href="#"
					className="hover:underline transition-colors duration-100 hover:text-indigo-400"
				>
					Términos
				</a>
				<a
					href="#"
					className="hover:underline transition-colors duration-100 hover:text-indigo-400"
				>
					Ayuda
				</a>
			</div>
		</footer>
	);
}
