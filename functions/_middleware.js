const HTML_CONTENT_TYPE = 'text/html';

class PwaHeadInjector {
  element(element) {
    element.append(
      '<link rel="manifest" href="/manifest.webmanifest">' +
      '<meta name="theme-color" content="#0f766e">' +
      '<meta name="apple-mobile-web-app-capable" content="yes">' +
      '<meta name="apple-mobile-web-app-title" content="IPV Digital">',
      { html: true }
    );
  }
}

class PwaScriptInjector {
  element(element) {
    element.append('<script src="/pwa-install.js" defer></script>', { html: true });
  }
}

export async function onRequest({ request, next }) {
  const response = await next();
  const contentType = response.headers.get('content-type') || '';

  if (!response.ok || !contentType.toLowerCase().includes(HTML_CONTENT_TYPE)) {
    return response;
  }

  return new HTMLRewriter()
    .on('head', new PwaHeadInjector())
    .on('body', new PwaScriptInjector())
    .transform(response);
}
