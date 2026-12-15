// Decoración de temporada: script del <head> que activa src/temporada/navidad.css hasta el inicio
// de las clases de enero. Fija además el desfase de cada animación según el reloj, para que la
// nieve y las luces sigan donde estaban al cambiar de página en lugar de reiniciarse.

const FIN = '2027-01-07T00:00:00-04:00';

// Duración de cada animación y si alterna ida y vuelta, en cuyo caso su ciclo dura el doble.
const ANIMACIONES = {
	'nieve-duracion-lejos': [30000, false],
	'nieve-duracion-cerca': [26000, false],
	'nieve-duracion-vaiven-lejos': [9000, true],
	'nieve-duracion-vaiven-cerca': [6000, true],
	'luces-duracion': [2400, true],
};

function activarNavidad(fin, animaciones) {
	const ahora = Date.now();
	if (ahora >= Date.parse(fin)) return;
	const raiz = document.documentElement;
	for (const [variable, [ms, alterna]] of Object.entries(animaciones)) {
		const ciclo = alterna ? ms * 2 : ms;
		raiz.style.setProperty(`--${variable}`, `${ms}ms`);
		raiz.style.setProperty(`--${variable.replace('duracion', 'desfase')}`, `${-(ahora % ciclo)}ms`);
	}
	raiz.dataset.navidad = '';
}

export const navidadHead = [
	{
		tag: 'script',
		content: `(${activarNavidad})(${JSON.stringify(FIN)}, ${JSON.stringify(ANIMACIONES)});`,
	},
];
