import {Hono} from "hono";
// docs:start component
export const URL = '/s05/d01/message';

function init(app: Hono) {
	app.get(URL, (c) => {
		const message = c.req.query('message') ?? '-';
		return c.render(
			<h3>{message}!</h3>
		)
	});
}

export const s05d01message = {
	URL,
	init,
}
// docs:end component
