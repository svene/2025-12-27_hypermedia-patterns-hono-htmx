import {Hono} from "hono";
// docs:start page
import {S03d04MpaLayout} from "./s03d04mpalayout.tsx";
export const URL = '/s03/d04p2';

function init(app: Hono) {
	app.get(URL, (c) => {
		return c.render(
			<S03d04MpaLayout selectedMenu="page2">
				<div className="is-flex is-justify-content-space-around p-1">
					<div className="p-1">
						<h4 class="subtitle is-4">Lorem ipsum dolor sit amet</h4>
					</div>
				</div>
			</S03d04MpaLayout>
		)
	});
}
// docs:end page

export const s03d04p2 = {
	URL,
	init,
}

