import type { Child } from 'hono/jsx'
// docs:start page
import {s03d04p1} from "./s03d04mpapage1.tsx";
import {s03d04p2} from "./s03d04mpapage2.tsx";

export const S03d04MpaLayout = (props: {selectedMenu: string, children: Child }) => (
	<html lang="en">
	<head>
		<meta charSet="UTF-8"/>
		<title>Application/Page Patterns</title>
		<script src="/static/js/htmx.org/4.0.0/htmx.js"></script>
		<link rel="stylesheet" href="/static/css/bulma/1.0.4/bulma.min.css"/>
		<link rel="stylesheet" href="/static/css/area_bulma.css"/>
	</head>

	<body>
	<section className="hero is-link">
		<div className="hero-body">
			<p className="title">Template Based Application/Page Patterns</p>
			<p className="subtitle">Hypermedia-Patterns Demo with HONO-JSX</p>
		</div>
	</section>

	<div className="container mt-1">
		<nav className="navbar" role="navigation" aria-label="main navigation">
			<div className="navbar-menu">
				<div className="navbar-start">
					<a class={`navbar-item ${props.selectedMenu === 'page1' ? 'is-selected' : ''}`} href={s03d04p1.URL}>Page 1</a>
					<a class={`navbar-item ${props.selectedMenu === 'page2' ? 'is-selected' : ''}`} href={s03d04p2.URL}>Page 2</a>
				</div>
			</div>
		</nav>

		<div className="p-1 mt-1 area-border" style="min-height: 500px">
			{props.children}
		</div>

		{/*docs:end page*/}
		<hr/>
		<a href="http://localhost:4321/technologies/03_hono/s03/#4-mpa-example">Docs</a>
		{/*docs:start page*/}

	</div>


	</body>
	</html>
);
// docs:end page

