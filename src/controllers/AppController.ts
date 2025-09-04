/**
 * ==========================================================================
 * Gaman Controller
 * ==========================================================================
 *
 * This controller handles the core logic for your application.
 * Controllers in GamanJS keep your code clean, modular, and
 * easy to maintain — just like a well-structured MVC pattern.
 *
 * Example:
 *    HelloWorld(ctx) {
 *        return Res.json({ message: '❤️ Welcome to GamanJS' });
 *    }
 *
 * For more details, visit:
 * 		https://gaman.7togk.id/docs/overview/controllers/
 *
 * ==========================================================================
 */

import { composeController } from '@gaman/core';
import Response from '../utils/Response';

export default composeController(() => ({
	HelloWorld(ctx) {
		return Response.success(null, {
			url: {
				hostname: ctx.url.hostname ?? null,
				pathname: ctx.url.pathname ?? null,
				search: ctx.url.search ?? null,
			},
			request: {
				method: ctx.request.method ?? null,
				pathname: ctx.request.pathname ?? null,
				ip: ctx.request.ip ?? null,
			},
			headers: {
				contentType: ctx.headers.get('content-type') ?? null,
				userAgent: ctx.headers.get('user-agent') ?? null,
			},
			headerKey: {
				authorization: ctx.header('authorization') ?? null,
				accept: ctx.header('Accept') ?? null,
			},
			param: {
				id: ctx.param('id') ?? null,
			},
			query: {
				search: ctx.query('q') ?? null,
				page: ctx.query.page ?? null,
				tags: ctx.query.tags ?? null,
			},
			env: process.env.TEST,
		});
	},
}));
