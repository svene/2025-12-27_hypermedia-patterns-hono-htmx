import {Hono} from "hono";
// docs:start page
import {HelloWorldContentJsx} from "../c00jsxcomponents/helloworldcontentjsx.tsx";

export const URL = '/s02/d04';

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
				<h1>Page with ContentParams-Component</h1>
				{/* Include Component: */}
				<HelloWorldContentJsx>
					How are you?<br/>
					Hopefully <strong>very well</strong>.<br/>
					<p>See you soon!</p>
				</HelloWorldContentJsx>
				{/*docs:end page*/}
				<hr/>
				<a href="http://localhost:4321/technologies/03_hono/s02/#4-content-parameter">Docs</a>
				{/*docs:start page*/}
			</div>
			</body>
			</html>
		)
	});
}
// docs:end page

export const s02d04 = {
	URL,
	init,
}
