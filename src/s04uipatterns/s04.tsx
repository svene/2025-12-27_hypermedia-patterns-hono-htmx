import {Hono} from "hono";
import {Maincard} from "../c00jsxcomponents/maincard.tsx";
import {s04d01} from "./s04d01";
import {s04d02} from "./s04d02";

function init(app: Hono) {
	s04d01.init(app);
	s04d02.init(app);
}

export const S04Menu = () => (
	<>
		<section className="section">
			<h1 className="title">UI Patterns</h1>
			<h2 className="subtitle">For reusable UI parts and components</h2>

			<div className="fixed-grid">
				<div className="grid">
					<Maincard
						url={s04d01.URL}
						title={<>Parent Child</>}
					>
						<div>Demo...</div>
					</Maincard>

					<Maincard
						url={s04d02.URL}
						title={<>Forwarder</>}
					>
						<div>Demo...</div>
					</Maincard>

				</div>
			</div>
		</section>
	</>
);

export const s04 = {
	init,
};
