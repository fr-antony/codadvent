class UpsideDecoy extends HTMLElement {
	constructor() {
		super();
		// Shadow DOM fermé : isolation complète contre le Mind Flayer
		const shadow = this.attachShadow({ mode: 'closed' });

		shadow.innerHTML = `
			<style>
				:host {
					display: block;
					width: 100%;
					max-width: 440px;
				}

				.card {
					background: linear-gradient(180deg, rgba(35, 10, 12, 0.85) 0%, rgba(14, 14, 17, 0.95) 100%);
					border: 1px solid rgba(239, 68, 68, 0.45);
					box-shadow: 0 0 25px rgba(220, 38, 38, 0.15), inset 0 0 15px rgba(220, 38, 38, 0.1);
					padding: 24px;
					position: relative;
					font-family: 'Inter', sans-serif;
					color: #fff;
				}

				.card-header {
					display: flex;
					justify-content: space-between;
					align-items: center;
					font-size: 0.75rem;
					letter-spacing: 2px;
					color: #ef4444;
					text-transform: uppercase;
					margin-bottom: 18px;
					border-bottom: 1px solid rgba(239, 68, 68, 0.2);
					padding-bottom: 10px;
				}

				.dot {
					width: 6px;
					height: 6px;
					background-color: #ef4444;
					border-radius: 50%;
					box-shadow: 0 0 8px #ef4444;
					animation: blink 1.5s infinite;
				}

				@keyframes blink {
					0%, 100% { opacity: 1; }
					50% { opacity: 0.2; }
				}

				.arena {
					height: 160px;
					background: rgba(0, 0, 0, 0.5);
					border: 1px dashed rgba(239, 68, 68, 0.3);
					position: relative;
					overflow: hidden;
					margin-bottom: 18px;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.decoy-btn {
					position: absolute;
					background: rgba(239, 68, 68, 0.15);
					border: 1px solid #ef4444;
					color: #ff3b3b;
					padding: 10px 18px;
					font-size: 0.8rem;
					font-weight: 700;
					letter-spacing: 2px;
					text-transform: uppercase;
					cursor: pointer;
					transition: top 0.15s ease-out, left 0.15s ease-out, background 0.2s;
					box-shadow: 0 0 12px rgba(239, 68, 68, 0.3);
				}

				.decoy-btn:hover {
					background: #ef4444;
					color: #09090b;
				}

				.status {
					font-size: 0.8rem;
					color: #a1a1aa;
					display: flex;
					justify-content: space-between;
				}

				.status span {
					color: #ff3b3b;
					font-weight: 600;
				}
			</style>

			<div class="card">
				<div class="card-header">
					<span>LEURRE ACTIF // SHADOW DOM</span>
					<div class="dot"></div>
				</div>

				<div class="arena" id="arena">
					<button class="decoy-btn" id="target">CAPTURER LE SIGNAL</button>
				</div>

				<div class="status">
					<div>DISTRACTION : <span id="score">0%</span></div>
					<div id="msg">ENTITÉ EN ATTENTE...</div>
				</div>
			</div>
		`;

		const arena = shadow.querySelector('#arena');
		const btn = shadow.querySelector('#target');
		const scoreEl = shadow.querySelector('#score');
		const msgEl = shadow.querySelector('#msg');

		const messages = [
			"ANALYSE DU LEURRE...",
			"BOUCLE INUTILE DÉTECTÉE",
			"LE MIND FLAYER OBSERVE...",
			"AUCUNE FAILLE TROUVÉE",
			"ROVER EN SÉCURITÉ"
		];

		let distraction = 0;

		const moveButton = () => {
			const maxX = arena.clientWidth - btn.offsetWidth - 10;
			const maxY = arena.clientHeight - btn.offsetHeight - 10;
			const randomX = Math.max(10, Math.floor(Math.random() * maxX));
			const randomY = Math.max(10, Math.floor(Math.random() * maxY));

			btn.style.left = `${randomX}px`;
			btn.style.top = `${randomY}px`;

			distraction = Math.min(100, distraction + 7);
			scoreEl.textContent = `${distraction}%`;
			msgEl.textContent = messages[Math.floor(Math.random() * messages.length)];
		};

		// Le bouton fuit dès qu'on essaie de l'approcher ou de cliquer dessus
		btn.addEventListener('mouseover', moveButton);
		btn.addEventListener('click', moveButton);
	}
}

customElements.define('upside-decoy', UpsideDecoy);
