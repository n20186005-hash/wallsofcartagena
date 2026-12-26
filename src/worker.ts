interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && url.hostname === 'wallsofcartagena.com') { url.protocol = 'https:'; return Response.redirect(url.href, 308); }
    if (['/404', '/404.html', '/404/'].includes(url.pathname)) {
      // Missing-path fallback lets ASSETS serve its custom404 without the /404.html canonical redirect.
      const fallback = new URL('/__wall_guide_not_found__', url);
      const response = await env.ASSETS.fetch(new Request(fallback, request));
      const headers = new Headers(response.headers);
      headers.delete('location'); headers.set('x-robots-tag', 'noindex'); headers.set('cache-control', 'no-store');
      return new Response(request.method === 'HEAD' ? null : response.body, { status: 404, headers });
    }
    if (url.pathname === '/api/weather') {
      return new Response(
        request.method === 'HEAD' ? null : JSON.stringify({ error: 'Use the official IDEAM forecast linked from the site.' }),
        { status: 410, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } },
      );
    }
    const response = await env.ASSETS.fetch(request);
    if (response.status === 404) { const headers = new Headers(response.headers); headers.set('x-robots-tag', 'noindex'); headers.set('cache-control', 'no-store'); headers.delete('location'); return new Response(request.method === 'HEAD' ? null : response.body, { status: 404, headers }); }
    return response;
  },
};
