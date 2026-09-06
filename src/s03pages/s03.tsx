import {Hono} from "hono";
import {s03d01} from "./s03d01";
import {s03d02} from "./s03d02";
import {Maincard} from "../c00jsxcomponents/maincard.tsx";
import {s03d03} from "./s03d03.tsx";
import {s03d04p1} from "./s03d04mpapage1.tsx";
import {s03d04p2} from "./s03d04mpapage2.tsx";

function init(app: Hono) {
	s03d01.init(app);
	s03d02.init(app);
	s03d03.init(app);
	s03d04p1.init(app);
	s03d04p2.init(app);
}

export const S03Menu = () => (
	<>
		<section className="section">
			<h1 className="title">Page Patterns</h1>
			<h2 className="subtitle">For Multi Page Applications (MPAs)<br/>or just a single page</h2>

			<div className="fixed-grid">
				<div className="grid">
					<Maincard
						url={s03d01.URL}
						title={<>Content Page</>}
						recommendation={<>Recommended for most use cases</>}
					>
						<div>Demo...</div>
					</Maincard>

					<Maincard
						url={s03d02.URL + '?greeting=Hey You!'}
						title={<>Content Page</>}
						subtitle={<>taking a parameter</>}
						recommendation={<>When the page itself needs a parameter</>}
					>
						<div>Demo...</div>
					</Maincard>

					<Maincard
						url={s03d03.URL + '?greeting=Hey You!'}
						title={<>Custom Page</>}
						subtitle={<>taking a parameter</>}
						recommendation={<>When the opinionated content page does not fit</>}
					>
						<div>Demo...</div>
					</Maincard>

					<Maincard
						url={s03d04p1.URL}
						title={<>MPA Example</>}
						subtitle={<>with menu</>}
					>
						<div>Demo...</div>
					</Maincard>
				</div>
			</div>
		</section>
	</>
);

export const s03 = {
	init,
};
