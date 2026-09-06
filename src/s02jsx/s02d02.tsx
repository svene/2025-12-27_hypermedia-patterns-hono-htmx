import {Hono} from "hono";
// docs:start page
import {HelloWorldJsx} from "../c00jsxcomponents/helloworldjsx";

export const URL = '/s02/d02';

function init(app: Hono) {
	app.get(URL, (c) => {
		return c.render(
			<html lang="en">
			<head>
				<meta charset="UTF-8"/>
				<link rel="stylesheet" href="/static/css/simplepage.css"/>
				<link rel="stylesheet" href="/static/css/area_simple.css"/>
			</head>

			<body class="page">
			<div>
				<h1>Page with Component</h1>
				<HelloWorldJsx/>
				{/*docs:end page*/}
				<hr/>
				<a href="http://localhost:4321/technologies/03_hono/s02/#2-jsx-component-page">Docs</a>
				{/*docs:start page*/}
			</div>
			</body>
			</html>
		)
	});
}
// docs:end page

export const s02d02 = {
	URL,
	init,
}
