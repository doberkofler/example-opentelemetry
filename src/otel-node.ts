import {NodeSDK} from '@opentelemetry/sdk-node';
import {OTLPTraceExporter} from '@opentelemetry/exporter-trace-otlp-http';
import {trace, context, type Tracer} from '@opentelemetry/api';
export {type Tracer};

let _sdk: NodeSDK | null = null;

export const otelStart = (url: string): void => {
	otelShutdown();

	_sdk = new NodeSDK({
		traceExporter: new OTLPTraceExporter({
			url,
		}),
	});

	_sdk.start();
};

export const otelShutdown = async (): Promise<void> => {
	if (_sdk) {
		await _sdk.shutdown();
		_sdk = null;
	}
};

export const otelGetTracer = (name: string): Tracer => trace.getTracer(name);

export const otelFetchGetJson = async (
	url: string,
	tracer: Tracer,
	spanName: string = ''
): Promise<JSON> => {
	if (spanName.length === 0) {
		spanName = `otelFetchGetJson "${url}"`;
	}

	const span = tracer.startSpan(spanName, {
		attributes: {
			'http.url': url,
			'http.method': 'GET',
		},
	});

	return await context.with(trace.setSpan(context.active(), span), async () => {
		try {
			const response = await fetch(url);
			span.setAttribute('http.status_code', response.status);

			const json = await response.json();
			return json;
		} catch (error: unknown) {
			if (error instanceof Error) {
				span.recordException(error);
				span.setStatus({code: 2, message: error.message});
			}
			throw error;
		} finally {
			span.end();
		}
	});
};
