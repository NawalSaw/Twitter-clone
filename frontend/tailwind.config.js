import daisyui from "daisyui";
import daisyUIThemes from "daisyui/src/theming/themes";
/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {},
	},
	plugins: [daisyui],

	daisyui: {
		themes: [
			"black",
			{
				light: {
					...daisyUIThemes["light"],
					primary: "rgb(29, 155, 240)",
					secondary: "rgb(220, 222, 224)",
				},
			},
		],
	},
};