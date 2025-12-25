/** @format */

export default function AboutPage({ isDark, onClose }) {
	return (
		<section
			className={`relative px-4 sm:px-8 py-8 sm:py-12 rounded-2xl shadow-lg text-center transition-all duration-500 ease-in-out
        ${
					isDark
						? "bg-gradient-to-br from-[#071a2c] via-[#0c192a] to-[#2a1030] text-gray-100 border border-gray-700"
						: "bg-gradient-to-br from-[#bcd0ff] via-[#f5c3d6] to-[#f4efc8] text-gray-900 border border-gray-300"
				}`}
		>
			{/* Botón cerrar dentro del cuadro */}
			<button
				onClick={onClose}
				className="absolute top-3 right-3 bg-indigo-600 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
				title="Cerrar"
			>
				✖
			</button>

			{/* Foto/Icono */}
			<div className="mb-6 flex justify-center">
				<div
					className={`
            inline-flex items-center justify-center
            w-20 h-20 sm:w-24 sm:h-24 rounded-full
            ring-2 ring-indigo-400/60
            shadow-[0_0_40px_8px_rgba(99,102,241,0.35)]
            overflow-hidden
            ${isDark ? "bg-[#0f2740]" : "bg-white/70"}
          `}
				>
					<img
						src="src/assets/angel.jpg"
						alt="Foto de Angel"
						className="w-full h-full object-cover"
					/>
				</div>
			</div>

			{/* Texto */}
			<h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
				Acerca del creador ✨
			</h1>

			<p className="text-sm sm:text-base md:text-lg opacity-80 max-w-3xl mx-auto leading-relaxed">
				Soy Angel, un desarrollador obsesionado con la claridad visual y la
				elegancia funcional. Mi trabajo busca siempre transformar la experiencia
				digital en algo más que utilitario: un espacio donde cada detalle
				transmite coherencia y vida.
			</p>

			<p className="text-sm sm:text-base md:text-lg opacity-80 max-w-3xl mx-auto leading-relaxed mt-6">
				WebNote nació como un proyecto personal para mi portafolio. Quería
				demostrar que una aplicación de notas podía ser más que un simple
				contenedor de texto: debía convertirse en un lienzo minimalista, con
				gradientes sutiles, glassmorphism y micro‑interacciones que
				transmitieran fluidez.
			</p>

			<p className="mt-8 text-xs sm:text-sm opacity-60">
				Creado con pasión por Angel · WebNote v1.0.0
			</p>
		</section>
	);
}
