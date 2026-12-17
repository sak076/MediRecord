import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "medirecord-healthcare",
		compatibilityDate: "2026-12-17",
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			enabled: true,
		},
	},
});
