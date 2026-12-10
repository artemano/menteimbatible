/* Píxel de Meta · conjunto de datos «Mente Imbatible» (1161222943165925)
   Se carga en las dos páginas: la del sistema (/) y la del libro (/la-vocecita/).
   Cada página dice cuál es con el atributo data-pixel-page en <html>.

   Eventos que envía:
   - PageView      al cargar cualquier página
   - ViewContent   al cargar, con el nombre e id de Hotmart del producto de esa página
   - ClicComprar   (personalizado) al hacer clic en un enlace que va al pago de Hotmart
   - LeerCapitulo  (personalizado) al abrir el capítulo gratis, una vez por visita
   Las compras (Purchase) no se envían desde aquí: las manda Hotmart desde su página de pago. */

!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState = true; // abrir el capítulo (#leer) no cuenta como otra visita a la página
fbq('set', 'autoConfig', false, '1161222943165925'); // sin clics detectados automáticamente: los eventos son solo los de este archivo
fbq('init', '1161222943165925');
fbq('track', 'PageView');

(function () {
  var productos = {
    libro:   { content_name: 'Libro Silencia la Vocecita', content_ids: ['L107795089A'], content_type: 'product' },
    sistema: { content_name: 'Sistema Mente Imbatible',   content_ids: ['F107381026O'], content_type: 'product' }
  };
  var pagina = document.documentElement.getAttribute('data-pixel-page');
  var producto = productos[pagina];
  if (!producto) return;

  fbq('track', 'ViewContent', producto);

  function cerca(e, selector) {
    return e.target && e.target.closest ? e.target.closest(selector) : null;
  }

  // Clic en cualquier botón o enlace que lleve al pago de Hotmart
  document.addEventListener('click', function (e) {
    if (cerca(e, 'a[href*="pay.hotmart.com"]')) {
      fbq('trackCustom', 'ClicComprar', { content_name: producto.content_name, content_ids: producto.content_ids });
    }
  }, true);

  // Apertura del capítulo gratis (botón o enlace directo a #leer), una vez por visita
  var leido = false;
  function leerCapitulo() {
    if (leido) return;
    leido = true;
    fbq('trackCustom', 'LeerCapitulo', { content_name: producto.content_name });
  }
  document.addEventListener('click', function (e) {
    if (cerca(e, '[data-open-reader]')) leerCapitulo();
  }, true);
  if (location.hash === '#leer') leerCapitulo();
  window.addEventListener('popstate', function () {
    if (location.hash === '#leer') leerCapitulo();
  });
})();
