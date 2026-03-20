import {
	otelStart,
	otelShutdown,
	otelGetTracer,
	otelFetchGetJson,
	type Tracer,
} from './otel-node.ts';

const testTimeout = (tracer: Tracer): Promise<void> => {
	return new Promise((resolve) => {
		const span = tracer.startSpan('example-span');
		span.setAttribute('custom.key', 'some-value');

		setTimeout(() => {
			span.end();
			resolve();
		}, 300);
	});
};

const testFetch = async (tracer: Tracer): Promise<void> => {
	const data = await otelFetchGetJson(
		'https://jsonplaceholder.typicode.com/posts',
		tracer,
		'testFetch - success'
	);
	console.log(data);

	await otelFetchGetJson(
		'https://jsonplaceholder.typicode.com/invalid',
		tracer,
		'testFetch - error'
	);
};

const main = async (): Promise<void> => {
	otelStart('http://localhost:4318/v1/traces');

	const _tracer = otelGetTracer('test-trace');

	await testTimeout(_tracer);
	await testFetch(_tracer);

	await otelShutdown();
};

void main();
