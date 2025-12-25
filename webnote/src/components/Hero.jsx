/** @format */

export default function Hero({ onCreate, isDark }) {
	return (
		<section
			className={`
        relative flex flex-col items-center justify-center text-center
        rounded-2xl px-8 py-16 overflow-hidden mb-6 mt-12   /* 👈 empuje hacia abajo */
        transition-all duration-500 ease-in-out
        hover:shadow-lg hover:scale-[1.01]
        animate-[fadeIn_600ms_ease-out]
        ${
					isDark
						? "bg-gradient-to-br from-[#071a2c] via-[#0c192a] to-[#2a1030] text-gray-100 border border-gray-700"
						: "bg-gradient-to-br from-[#bcd0ff] via-[#f5c3d6] to-[#f4efc8] text-gray-900 border border-gray-300"
				}
      `}
			style={{
				boxShadow: isDark
					? "0 20px 60px rgba(10, 20, 40, 0.5)"
					: "0 20px 60px rgba(40, 30, 20, 0.25)",
				minHeight: "60vh", // 👈 asegura que se vea centrado en pantalla
			}}
		>
			{/* Glow decorativo */}
			<div
				className="absolute inset-0 pointer-events-none"
				aria-hidden
				style={{
					background:
						"radial-gradient(1200px 400px at 10% -10%, rgba(135, 206, 250, 0.25), transparent 60%), radial-gradient(800px 300px at 90% 110%, rgba(255, 105, 180, 0.22), transparent 70%)",
					mixBlendMode: "screen",
				}}
			/>

			{/* Ícono grande con pulso sutil */}
			<div className="mb-6">
				<div
					className={`
            inline-flex items-center justify-center
            w-28 h-28 rounded-full
            ring-2 ring-indigo-400/60
            shadow-[0_0_40px_8px_rgba(99,102,241,0.35)]
            animate-[pulseSoft_2200ms_ease-in-out_infinite]
            ${isDark ? "bg-[#0f2740]" : "bg-white/70"}
          `}
				>
					<span className="text-5xl">🗒️</span>
				</div>
			</div>

			{/* Título y frase */}
			<h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
				Donde las ideas encuentran forma
			</h2>
			<p className="text-lg sm:text-xl opacity-80 max-w-2xl">
				Comienza tu primer trazo: captura, ordena y revela el hilo de tus
				pensamientos.
			</p>

			{/* CTA */}
			<button
				onClick={onCreate}
				className={`
          mt-8 px-6 py-3 rounded-lg font-semibold
          transition-all duration-300
          hover:scale-105 hover:shadow-lg
          bg-indigo-600 text-white hover:bg-indigo-700
        `}
			>
				Crear primera nota
			</button>

			{/* Pie inspiracional */}
			<p className="mt-4 text-sm opacity-60">
				“La página en blanco aguarda el pulso de tu propósito.”
			</p>

			{/* Keyframes inline */}
			<style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseSoft {
          0%, 100% { transform: scale(1); box-shadow: 0 0 40px 8px rgba(99,102,241,0.35); }
          50%      { transform: scale(1.03); box-shadow: 0 0 55px 12px rgba(99,102,241,0.45); }
        }
      `}</style>
		</section>
	);
}
