interface ResponseData {
	status: boolean;
	statusCode: number;
	message?: string;
	[key: string]: any; // biar bisa merge content
}

class Response {
	static success(
		message: string | null = null,
		content: any = null,
		code = 200,
	) {
		let response: ResponseData = {
			status: true,
			statusCode: code,
		};

		if (message) {
			response.message = message;
		}

		if (content) {
			response = { ...response, ...content };
		}

		return Res.json(response, {
			status: code,
		});
	}

	static error(message: string | null = null, content: any = null, code = 500) {
		let response: ResponseData = {
			status: false,
			statusCode: code,
		};

		if (message) {
			response.message = message;
		}

		if (content) {
			response = { ...response, ...content };
		}

		return Res.json(response, {
			status: code,
		});
	}
}

export default Response;
