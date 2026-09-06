import {Hono} from "hono";
import { s01d01_init } from "./s01d01";
import {S01D01} from "./s01d01";
import {S01D02, s01d02_init} from "./s01d02";
import {s01d03} from "./s01d03";
import {s01d04} from "./s01d04";
import {s01d05} from "./s01d05";
import {Maincard} from "../c00jsxcomponents/maincard.tsx";

function init(app: Hono) {
	s01d01_init(app);
	s01d02_init(app);
	s01d03.init(app);
	s01d04.init(app);
	s01d05.init(app);
}

export const S01Menu = () => (
	<>
		<section className="section">
			<h1 className="title">Simple Pages using HTML Helper</h1>
			<h2 className="subtitle">For basic usecases. Needs an endpoint.</h2>
			<h6 className="subtitle"></h6>

			<div className="fixed-grid">
				<div className="grid">
					<Maincard
						url={S01D01.URL}
						title={<>Basic HTML Page</>}
						subtitle={<>made using HTML Helper</>}
					>
						<div>Demo...</div>
					</Maincard>
					<Maincard
						url={S01D02.URL}
						title={<>Basic HTML Page</>}
						subtitle={<>using a HTML component</>}
					>
						<div>Demo...</div>
					</Maincard>
					<Maincard
						url={s01d03.URL + '?greetee=You'}
						title={<>Page and Component</>}
						subtitle={<>with parameters</>}
						recommendation={<>When page and/or component need parameters</>}
					>
						<div>Demo...</div>
					</Maincard>
					<Maincard
						url={s01d04.URL}
						title={<>Content parameter</>}
						subtitle={<>passed from page to component</>}
						recommendation={<>When html needs to be passed into component</>}
					>
						<div>Demo...</div>
					</Maincard>
					<Maincard
						url={s01d05.URL}
						title={<>Nested components</>}
						subtitle={<>or: template in template</>}
						recommendation={<>If you need components in content-parameters</>}
					>
						<div>Demo...</div>
					</Maincard>
				</div>
			</div>
		</section>
	</>
	);

export const s01 = {
	init,
};
