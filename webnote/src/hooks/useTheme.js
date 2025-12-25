/** @format */

// src/hooks/useTheme.js
import { useState, useEffect } from "react";

export function useTheme() {
	const [isDark, setIsDark] = useState(false);

	// cargar tema guardado
	useEffect(() => {
		const saved = localStorage.getItem("webnote-theme");
		if (saved) {
			setIsDark(saved === "dark");
		}
	}, []);

	// alternar tema y guardar en localStorage
	const toggleTheme = () => {
		setIsDark((prev) => {
			const next = !prev;
			localStorage.setItem("webnote-theme", next ? "dark" : "light");
			return next;
		});
	};

	return { isDark, toggleTheme };
}
