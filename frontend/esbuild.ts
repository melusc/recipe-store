/*!
	Copyright 2026 Luca Schnellmann <oss@lusc.ch>

	This file is part of recipe-store.

	This program is free software: you can redistribute it
	and/or modify it under the terms of the GNU General Public
	License as published by the Free Software Foundation,
	either version 3 of the License, or (at your option)
	any later version.

	This program is distributed in the hope that it will be
	useful, but WITHOUT ANY WARRANTY; without even the implied
	warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR
	PURPOSE. See the GNU General Public License for more details.

	You should have received a copy of the GNU General Public
	License along with this program. If not, see <https://www.gnu.org/licenses/>.
*/

import esbuild from 'esbuild';

await esbuild.build({
	absWorkingDir: import.meta.dirname,
	entryPoints: ['static/**/*', 'src/base.html', 'src/index.ts'],
	logLevel: 'info',
	minify: true,
	platform: 'browser',
	format: 'esm',
	sourcemap: true,
	outdir: 'dist',
	bundle: true,
	packages: 'external',
	loader: {
		'.html': 'copy',
	},
});
