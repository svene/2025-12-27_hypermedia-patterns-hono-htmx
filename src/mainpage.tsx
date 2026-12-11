import {Hono} from "hono";
import { serveStatic } from '@hono/bun'
import {s00, S00Menu} from "./s00hello/s00";
import {s01, S01Menu} from "./s01html/s01";
import {s02, S02Menu} from "./s02jsx/s02";
import {s03, S03Menu} from "./s03pages/s03";
import {s04, S04Menu} from "./s04uipatterns/s04";
import {s05, S05Menu} from "./s05htmx/s05";

function init(app: Hono) {
	app.use('/static/*', serveStatic({ root: './' }))
	app.get('/', (c) => {
		return c.render(
			<>
				<html lang="en">
				<head>
					<meta charSet="UTF-8"/>
					<title>Server Side Frontend Patterns</title>
					<script src="/static/js/htmx.org/4.0.0/htmx.js"></script>
					<link rel="stylesheet" href="/static/css/bulma/1.0.4/bulma.min.css"/>
				</head>

				<body>
				<div className="container">
					<section className="section">
						<div className="container">
							<h1 className="title">Server Side Frontend Patterns</h1>
							<p className="subtitle">with HONO using plain HTML and JSX</p>
						</div>
					</section>

					<S00Menu></S00Menu>
					<S01Menu></S01Menu>
					<S02Menu></S02Menu>
					<S03Menu></S03Menu>
					<S04Menu></S04Menu>
					<S05Menu></S05Menu>

				</div>
				</body>
				</html>
			</>
		)
	});

	s00.init(app);
	s01.init(app);
	s02.init(app);
	s03.init(app);
	s04.init(app);
	s05.init(app);
}

export const mainpage = {
	init,
}
