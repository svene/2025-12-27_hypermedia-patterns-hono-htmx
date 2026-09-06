import {Hono} from "hono";
import {html} from "hono/html"
// docs:start page
import {HELLO_WORLD} from "../components/helloworld"

export const S01D02 = {
	URL: '/s01/d02',
}

export function s01d02_init(app: Hono) {
	app.get(S01D02.URL, (c) => {
		return c.html(
			html`<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<link rel="stylesheet" href="/static/css/simplepage.css"/>
				<link rel="stylesheet" href="/static/css/area_simple.css"/>
			</head>

			<body class="page">
			<div>
				<h1>Page with Component</h1>
				<!-- Include Component: -->
				${HELLO_WORLD}
				<!-- docs:end page -->
				<hr>
				<a href="http://localhost:4321/technologies/03_hono/s01/#2-basic-page-using-a-html-component">Docs</a>
				<!-- docs:start page -->
			</div>
			</body>
			</html>`
		)
	})

}
// docs:end page

