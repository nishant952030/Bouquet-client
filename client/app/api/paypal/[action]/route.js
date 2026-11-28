import createOrder from "../../../../_api_legacy/paypal/create-order.js";
import captureOrder from "../../../../_api_legacy/paypal/capture-order.js";

const handlers = {
  "create-order": createOrder,
  "capture-order": captureOrder,
};

async function handleAction(request, { params }) {
  const { action } = await params;

  const handler = handlers[action];
  if (!handler) {
    return new Response(JSON.stringify({ error: `PayPal action '${action}' not found` }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const rawText = await request.text();
  let body = {};
  if (rawText) {
    try {
      body = JSON.parse(rawText);
    } catch (e) {
      body = rawText;
    }
  }

  const { searchParams } = new URL(request.url);
  const query = Object.fromEntries(searchParams.entries());

  const req = {
    method: request.method,
    headers: Object.fromEntries(request.headers.entries()),
    body,
    query: { ...query, action },
    url: request.url,
  };

  let responseStatus = 200;
  let responseHeaders = { "Content-Type": "application/json" };
  let responseBody = "";

  const res = {
    status(code) {
      responseStatus = code;
      return this;
    },
    json(data) {
      responseBody = JSON.stringify(data);
      return this;
    },
    setHeader(name, value) {
      responseHeaders[name] = value;
      return this;
    },
    send(data) {
      responseBody = typeof data === "string" ? data : JSON.stringify(data);
      return this;
    },
    end() {
      return this;
    },
  };

  try {
    await handler(req, res);
    return new Response(responseBody, {
      status: responseStatus,
      headers: responseHeaders,
    });
  } catch (err) {
    console.error(`Error in paypal handler [${action}]:`, err);
    return new Response(JSON.stringify({ error: err.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function GET(request, context) {
  return handleAction(request, context);
}

export async function POST(request, context) {
  return handleAction(request, context);
}
