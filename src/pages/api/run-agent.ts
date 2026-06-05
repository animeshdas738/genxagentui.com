import type { APIRoute } from 'astro';

export const prerender = false;

const ENDPOINT_MAP: Record<string, string> = {
  account_summary_agent: '/agents/account-summary',
  case_resolution_agent: '/agents/resolve',
  summarize_agent:       '/agents/summarize',
  sentiment_analyzer:    '/agents/sentiment',
};

export const POST: APIRoute = async ({ request }) => {
  const auth = request.headers.get('Authorization');
  if (!auth) {
    return new Response(JSON.stringify({ detail: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let agent_id: string, body: unknown;
  try {
    ({ agent_id, body } = await request.json());
  } catch {
    return new Response(JSON.stringify({ detail: 'Invalid request JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const path = ENDPOINT_MAP[agent_id];
  if (!path) {
    return new Response(JSON.stringify({ detail: `Unknown agent: ${agent_id}` }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const upstream = await fetch(`${import.meta.env.PUBLIC_API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: auth },
    body: JSON.stringify(body),
  });

  const data = await upstream.json();
  return new Response(JSON.stringify(data), {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
};
