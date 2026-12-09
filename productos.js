/* =========================================================================
   EPSILON STORE — productos.js
   Catálogo central + lógica compartida (carrito, WhatsApp, tarjetas).
   Lo cargan index.html y producto.html. Para agregar o editar productos,
   tocá solamente la lista PRODUCTOS de más abajo.

   ── CÓMO AGREGAR UN PRODUCTO ─────────────────────────────────────────────
   Copiá este molde dentro de PRODUCTOS (separado por coma):

   {
     id: 'mi-producto',                 // único, sin espacios ni tildes (va en la URL)
     nombre: 'Nombre del producto',
     categoria: 'relojes',              // 'relojes' o 'joyeria' (ver CATEGORIAS)
     etiqueta: 'Relojería casual',      // texto chico arriba a la derecha de la tarjeta
     precio: 25000,                     // número sin puntos. null = "Consultar precio"
     resumen: 'Texto corto para la tarjeta del catálogo.',
     descripcion: 'Texto más largo para la página del producto.',
     variantes: [                       // al menos una. Si hay una sola, no se muestra selector
       { id: 'negro', nombre: 'Dial Negro', color: '#111111',
         imagenes: ['archivo1.jpeg', 'archivo2.jpeg'] }   // la 1ª es la principal
     ],
     specs: [ ['Caja', 'Acero inoxidable'], ['Movimiento', 'Cuarzo'] ]
   }

   Opcionales por variante: precio (pisa el del producto), stock: false (sin stock),
   specs: [[...]] (especificaciones propias de esa variante, aparecen arriba).
   Las imágenes se buscan en la carpeta CONFIG.carpetaImagenes (assets/).
   Respetá mayúsculas, espacios y extensión: Hostinger distingue mayúsculas.
   ========================================================================= */
(function (global) {
  'use strict';

  var CONFIG = {
    tienda: 'Epsilon Store',
    whatsapp: '5491150012019',          // código de país + número, sin + ni espacios
    carpetaImagenes: 'assets/',
    paginaProducto: 'producto.html',
    storageKey: 'epsilon-carrito-v1',
    // Promo de Navidad: poné activa: false para quitar el descuento, los badges y el cartel de bienvenida.
    promo: { activa: true, porcentaje: 15, nombre: 'Navidad', sessionKey: 'epsilon-bienvenida-v1' },
    // Upsell del carrito: con CUALQUIER producto en el carrito se ofrecen estos productos con descuento extra.
    // productosRecomendados: se muestran (en este orden) los que todavía no están en el carrito, hasta maxTarjetas.
    // acumulaPromo: true  -> el descuento del combo se aplica sobre el precio ya rebajado por la promo.
    //               false -> se cobra el MENOR entre el precio con promo y el precio con el descuento del combo.
    upsell: {
      activo: true,
      productosRecomendados: ['lentes-sin-marco', 'pulseras-trebol', 'pulsera-cadena'],
      descuento: 10,
      acumulaPromo: true,
      maxPorPedido: 1,
      maxTarjetas: 2,
      texto: 'Sumalo a tu pedido por tan solo',
      textos: { 'lentes-sin-marco': 'Acompañalo con unos anteojos sin marco por tan solo' }
    }
  };

  var CONSULTAR = 'Consultar por WhatsApp';

  var CATEGORIAS = [
    { id: 'relojes', nombre: 'Relojes' },
    { id: 'joyeria', nombre: 'Joyería' },
    { id: 'accesorios', nombre: 'Accesorios' }
  ];

  /* ───────────────────────────── CATÁLOGO ───────────────────────────── */
  var PRODUCTOS = [
    {
      id: 'tomi-sport-octagonal',
      nombre: 'Reloj TOMI Sport Anadigi Octagonal',
      categoria: 'relojes',
      etiqueta: 'Relojería sport',
      precio: 37000,
      resumen: 'Diseño análogo–digital de alta resistencia con caja y correa en resina. Incluye estuche rígido original TOMI, luz LED y cronómetro.',
      descripcion: 'Reloj sport de formato octogonal con pantalla análoga–digital. Caja y correa en resina de alta resistencia, pensado para el uso diario. Cuenta con luz LED y cronómetro, y se entrega en su estuche rígido original TOMI.',
      variantes: [
        { id: 'negro', nombre: 'Negro Mate', color: '#16181c', imagenes: ['reloj-tomi.jpeg', 'RelojTomi.jpeg'] }
      ],
      specs: [
        ['Movimiento', 'Análogo–digital (Anadigi)'],
        ['Caja', 'Resina de alta resistencia, formato octogonal'],
        ['Correa', 'Resina'],
        ['Funciones', 'Luz LED y cronómetro'],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', 'Estuche rígido original TOMI']
      ]
    },
    {
      id: 'tomi-sport-2',
      nombre: 'Reloj TOMI Sport 2',
      categoria: 'relojes',
      etiqueta: 'Relojería sport',
      precio: 28000,
      resumen: 'Reloj sport TOMI de diseño moderno y gran presencia. Consultanos por más fotos y videos en muñeca.',
      descripcion: 'Reloj sport de la marca TOMI. Escribinos por WhatsApp y te enviamos fotos y videos en muñeca, además de la disponibilidad actual.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#8b8f96', imagenes: ['Tomi2.jpeg', 'Tomi2Gris.jpeg'] }
      ],
      specs: [
        ['Movimiento', CONSULTAR],
        ['Caja', CONSULTAR],
        ,
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'casio-classic-steel',
      nombre: 'Reloj Casio Classic Steel',
      categoria: 'relojes',
      etiqueta: 'Relojería clásica',
      precio: 28000,
      resumen: 'Clásico atemporal en acero inoxidable con fechador numérico. Disponible con dial celeste Tiffany o negro carbón.',
      descripcion: 'Un clásico de líneas limpias y versátil para todos los días. Caja y brazalete de acero inoxidable con fechador numérico y traba de seguridad. Elegí entre el dial celeste Tiffany sunburst o el dial negro carbón brillante.',
      variantes: [
        {
          id: 'celeste', nombre: 'Dial Celeste', color: '#8fd3e0',
          imagenes: ['Casio Celeste.jpeg', 'casio-celeste-wrist.jpeg'],
          specs: [
            ['Esfera', 'Celeste Tiffany sunburst con fechador numérico'],
            ['Malla', 'Brazalete jubilé en acero plateado pulido, con traba de seguridad']
          ]
        },
        {
          id: 'negro', nombre: 'Dial Negro', color: '#111214',
          imagenes: ['Casio Negro.jpeg', 'Casio Negro1.jpeg', 'casio-negro-hand.jpeg'],
          specs: [
            ['Esfera', 'Negro carbón brillante con índices cromados y fechador'],
            ['Malla', 'Eslabones macizos de acero inoxidable, con traba de seguridad']
          ]
        }
      ],
      specs: [
        ['Caja', 'Acero inoxidable'],
        ['Movimiento', 'Cuarzo analógico'],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'casio-negro-2',
      nombre: 'Reloj Casio Classic Negro 2',
      categoria: 'relojes',
      etiqueta: 'Relojería clásica',
      precio: 28000,
      resumen: 'Reloj Casio de la línea Classic con dial negro. Consultanos por más fotos y videos en muñeca.',
      descripcion: 'Reloj Casio de la línea Classic con dial negro. Escribinos por WhatsApp y te enviamos fotos y videos en muñeca, además de la disponibilidad actual.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#111214', imagenes: ['Casio Negro 2.jpeg'] }
      ],
      specs: [
        ['Movimiento', CONSULTAR],
        ['Caja', CONSULTAR],
        ['Malla', CONSULTAR],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'quartz-steel',
      nombre: 'Reloj Quartz Steel',
      categoria: 'relojes',
      etiqueta: 'Relojería casual',
      precio: 20000,
      resumen: 'Caja pulida en acero inoxidable, maquinaria de cuarzo de alta precisión y brazalete plateado. Tres colores de esfera.',
      descripcion: 'Reloj de cuarzo con caja pulida en acero inoxidable y brazalete plateado. Su esfera sunburst refleja la luz según el ángulo. Disponible en azul zafiro, blanco y negro.',
      variantes: [
        { id: 'azul', nombre: 'Azul Sunburst', color: '#1f4e9e', imagenes: ['Quarz Azul.jpeg'], specs: [['Esfera', 'Azul zafiro sunburst reflectiva']] },
        { id: 'blanco', nombre: 'Blanco', color: '#ecebe6', imagenes: ['Quarz blanco.jpeg'], specs: [['Esfera', 'Blanca']] },
        { id: 'negro', nombre: 'Negro', color: '#141516', imagenes: ['Quarz Negro.jpeg'], specs: [['Esfera', 'Negra']] }
      ],
      specs: [
        ['Caja', 'Acero inoxidable pulido'],
        ['Malla', 'Brazalete plateado'],
        ['Movimiento', 'Cuarzo de alta precisión'],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'quartz-santos',
      nombre: 'Reloj Quartz Santos',
      categoria: 'relojes',
      etiqueta: 'Relojería clásica',
      precio: 20000,
      resumen: 'Reloj de cuarzo de la línea Santos. Consultanos por más fotos y videos en muñeca.',
      descripcion: 'Reloj de cuarzo de la línea Santos. Escribinos por WhatsApp y te enviamos fotos y videos en muñeca, además de la disponibilidad actual.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#b9bcc2', imagenes: ['Quarz Santos.jpeg'] }
      ],
      specs: [
        ['Movimiento', 'Cuarzo'],
        ['Caja', CONSULTAR],
        ['Malla', CONSULTAR],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'casio-vintage',
      nombre: 'Casio Vintage',
      categoria: 'relojes',
      etiqueta: 'Relojería clásica',
      precio: 18000,
      resumen: 'Reloj Casio de estilo vintage. Consultanos por más fotos y videos en muñeca.',
      descripcion: 'Reloj Casio de estilo vintage. Escribinos por WhatsApp y te enviamos fotos y videos en muñeca, además de la disponibilidad actual.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#b9bcc2', imagenes: ['Quarz Santos (2).jpeg'] }
      ],
      specs: [
        ['Movimiento', CONSULTAR],
        ['Caja', CONSULTAR],
        ['Malla', CONSULTAR],
        ['Resistencia al agua', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'pulseras-trebol',
      nombre: 'Pulseras Trébol Four-Leaf Clover',
      categoria: 'joyeria',
      etiqueta: 'Joyería fina',
      precio: 7000,
      resumen: 'Pulseras finas con dijes de trébol de cuatro hojas. Baño dorado y plateado brillante con cierre regulable.',
      descripcion: 'Pulseras finas con dijes de trébol de cuatro hojas, con acabado en baño dorado y plateado brillante y cierre regulable para ajustarse a cada muñeca.',
      variantes: [
        { id: 'blanca', nombre: 'Blanca', color: '#f2efe8', imagenes: ['Pulsera van cleef blanca.jpeg'], specs: [['Detalle', 'Piedras de nácar blanco']] },
        { id: 'negra', nombre: 'Negra', color: '#141414', imagenes: ['pulsera van cleef Negras.jpeg'] }
      ],
      specs: [
        ['Diseño', 'Dije de trébol de cuatro hojas'],
        ['Acabado', 'Baño dorado o plateado brillante'],
        ['Cierre', 'Regulable'],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'pulsera-cadena',
      nombre: 'Pulsera Cadena',
      categoria: 'joyeria',
      etiqueta: 'Joyería fina',
      precio: 11500,
      resumen: 'Pulsera de cadena para uso diario. Consultanos por medidas y acabados.',
      descripcion: 'Pulsera de cadena para uso diario. Escribinos por WhatsApp para conocer las medidas y los acabados disponibles.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#c5a880', imagenes: ['Pulsera Cadena.jpeg'] }
      ],
      specs: [
        ['Material', CONSULTAR],
        ['Cierre', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'collar-van-cleef',
      nombre: 'Collar estilo Van Cleef',
      categoria: 'joyeria',
      etiqueta: 'Joyería fina',
      precio: 11500,
      resumen: 'Collar de joyería fina inspirado en la línea Van Cleef. Consultanos por disponibilidad.',
      descripcion: 'Collar de joyería fina inspirado en la línea Van Cleef. Escribinos por WhatsApp para conocer los acabados y la disponibilidad.',
      variantes: [
        { id: 'unico', nombre: 'Único', color: '#c5a880', imagenes: ['Collar van cleef.jpeg'] }
      ],
      specs: [
        ['Material', CONSULTAR],
        ['Cierre', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'joyeria-pandora',
      nombre: 'Joyería Pandora',
      categoria: 'joyeria',
      etiqueta: 'Joyería fina',
      precio: 7000,
      resumen: 'Selección de piezas Pandora en stock. Mirá todas las fotos y consultanos por la que más te guste.',
      descripcion: 'Selección de piezas Pandora disponibles en stock. Mirá todas las fotos y escribinos por WhatsApp para elegir tu pieza y coordinar la entrega.',
      variantes: [
        {
          id: 'unico', nombre: 'Único', color: '#c5a880',
          imagenes: ['Pandora.jpeg', 'Pandora (2).jpeg', 'Pandora (3).jpeg', 'Pandora (4).jpeg', 'Pandora (5).jpeg', 'Pandora (6).jpeg']
        }
      ],
      specs: [
        ['Material', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    },
    {
      id: 'lentes-sin-marco',
      nombre: 'Lentes sin marco de moda',
      categoria: 'accesorios',
      etiqueta: 'Accesorios',
      precio: 8500,
      resumen: 'Anteojos sin marco con lentes rectangulares de bordes facetados y detalles dorados. Tres colores de lente a elección.',
      descripcion: 'Lentes sin marco de estilo moderno: lentes rectangulares de bordes facetados, puente y bisagras en dorado y patillas negras. Elegí entre lente celeste, marrón o negro.',
      variantes: [
        // 📷 IMÁGENES: copiá estos archivos a la carpeta assets/ (la primera de cada lista es la foto principal).
        // Si querés usar otros nombres, cambialos acá y subí el archivo con ese mismo nombre.
        { id: 'celeste', nombre: 'Lente Celeste', color: '#9fb4cf', imagenes: ['lentes-celeste1.jpeg', 'lentes-celeste2.jpeg'] },
        { id: 'marron', nombre: 'Lente Marrón', color: '#6b3f22', imagenes: ['lentes-marron1.jpeg', 'lentes-marron2.jpeg'] },
        { id: 'negro', nombre: 'Lente Negro', color: '#1b1b1d', imagenes: ['lentes-negro1.jpeg', 'lentes-negro2_.jpeg'] }
      ],
      specs: [
        ['Estilo', 'Sin marco (rimless), lentes rectangulares con bordes facetados'],
        ['Detalles', 'Puente y bisagras dorados, patillas negras'],
        ['Material del armazón', CONSULTAR],
        ['Protección UV', CONSULTAR],
        ['Incluye', CONSULTAR]
      ]
    }
  ];

  /* ───────────────────────────── HELPERS ───────────────────────────── */
  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#0d0e10"/>' +
    '<circle cx="200" cy="190" r="46" fill="none" stroke="#C5A880" stroke-width="2" opacity=".6"/>' +
    '<path d="M200 164v26l16 10" fill="none" stroke="#C5A880" stroke-width="2" opacity=".6"/>' +
    '<text x="200" y="285" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" letter-spacing="3" fill="#94A3B8">IMAGEN PENDIENTE</text></svg>'
  );

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function img(file) { return CONFIG.carpetaImagenes + encodeURIComponent(file); }
  function imgFallback(el) {
    try { console.warn('[Epsilon] No se encontró la imagen: ' + decodeURIComponent(el.getAttribute('src'))); } catch (e) {}
    el.onerror = null;
    el.src = PLACEHOLDER;
  }
  function fmt(n) { return '$ ' + Number(n).toLocaleString('es-AR'); }
  function getProducto(id) {
    for (var i = 0; i < PRODUCTOS.length; i++) if (PRODUCTOS[i].id === id) return PRODUCTOS[i];
    return null;
  }
  function getVariante(p, vid) {
    for (var i = 0; i < p.variantes.length; i++) if (p.variantes[i].id === vid) return p.variantes[i];
    return p.variantes[0];
  }
  function indexVariante(p, vid) {
    for (var i = 0; i < p.variantes.length; i++) if (p.variantes[i].id === vid) return i;
    return 0;
  }
  function precioDe(p, v) {
    var pr = (v && v.precio !== undefined) ? v.precio : p.precio;
    return (pr === null || pr === undefined) ? null : pr;
  }
  // ── Promo: el precio de lista queda en PRODUCTOS; el descuento se calcula acá ──
  function promoActiva() { return !!(CONFIG.promo && CONFIG.promo.activa && CONFIG.promo.porcentaje > 0); }
  function precioFinal(precio) {
    if (precio === null || precio === undefined) return null;
    return promoActiva() ? Math.round(precio * (100 - CONFIG.promo.porcentaje) / 100) : precio;
  }
  function badgePromo() {
    if (!promoActiva()) return '';
    return '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-vino-navidad/95 border border-champagne-gold/60 text-champagne-light font-label-caps text-label-caps uppercase whitespace-nowrap">✦ ' + CONFIG.promo.porcentaje + '% OFF</span>';
  }
  function hayStock(p) { return p.variantes.some(function (v) { return v.stock !== false; }); }
  function titulo(p, v) { return p.variantes.length > 1 ? p.nombre + ' — ' + v.nombre : p.nombre; }
  function catNombre(id) {
    for (var i = 0; i < CATEGORIAS.length; i++) if (CATEGORIAS[i].id === id) return CATEGORIAS[i].nombre;
    return id;
  }
  function productUrl(id, vid) {
    return CONFIG.paginaProducto + '?id=' + encodeURIComponent(id) + (vid ? '&v=' + encodeURIComponent(vid) : '');
  }
  function absUrl(rel) {
    try {
      if (/^https?:$/.test(location.protocol)) return new URL(rel, location.href).href;
    } catch (e) {}
    return '';
  }
  function waLink(text) {
    return 'https://wa.me/' + CONFIG.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function similares(p, n) {
    var mismos = PRODUCTOS.filter(function (x) { return x.id !== p.id && x.categoria === p.categoria; });
    var otros = PRODUCTOS.filter(function (x) { return x.id !== p.id && x.categoria !== p.categoria; });
    return mismos.concat(otros).slice(0, n || 3);
  }

  /* ───────────────────────────── TARJETA ───────────────────────────── */
  var BTN = 'px-3.5 py-2.5 border border-primary/60 text-primary hover:bg-primary-container hover:text-on-primary-container hover:border-primary transition-colors flex items-center gap-2 font-label-caps text-label-caps uppercase active:scale-95 whitespace-nowrap';

  function accionCard(p, compact) {
    var v = p.variantes[0];
    var url = productUrl(p.id);
    if (compact) {
      return '<span class="' + BTN + '">Ver detalle</span>';
    }
    if (precioDe(p, v) === null) {
      var msg = 'Hola ' + CONFIG.tienda + '! Quisiera consultar el precio de: ' + p.nombre + '.';
      return '<a href="' + waLink(msg) + '" target="_blank" rel="noopener noreferrer" class="' + BTN + '">' +
        '<span class="material-symbols-outlined text-sm">chat</span><span>Consultar</span></a>';
    }
    if (p.variantes.length > 1) {
      return '<a href="' + url + '" class="' + BTN + '"><span>Elegir color</span>' +
        '<span class="material-symbols-outlined text-sm">arrow_forward</span></a>';
    }
    if (v.stock === false) {
      return '<span class="px-3.5 py-2.5 border border-titanium-border text-platinum-muted font-label-caps text-label-caps uppercase">Sin stock</span>';
    }
    return '<button type="button" data-add="' + esc(p.id) + '" data-v="' + esc(v.id) + '" class="' + BTN + '">' +
      '<span class="material-symbols-outlined text-sm">add_shopping_cart</span><span>Agregar</span></button>';
  }

  function cardHTML(p, opts) {
    opts = opts || {};
    var compact = !!opts.compact;
    var v = p.variantes[0];
    var url = productUrl(p.id);
    var precio = precioDe(p, v);
    var stock = hayStock(p);

    var swatches = '';
    if (p.variantes.length > 1) {
      swatches = '<div class="flex items-center gap-2 mb-3" aria-label="Variantes disponibles">' +
        p.variantes.map(function (x) {
          return '<span title="' + esc(x.nombre) + '" class="w-3 h-3 border border-titanium-border" style="background:' + esc(x.color) + '"></span>';
        }).join('') +
        '<span class="font-label-caps text-label-caps text-platinum-muted uppercase ml-1">' + p.variantes.length + ' opciones</span></div>';
    }

    var badgeStock = stock
      ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-stock"></span><span class="font-label-caps text-label-caps text-emerald-stock uppercase tracking-wider">Stock disponible</span>'
      : '<span class="font-label-caps text-label-caps text-platinum-muted uppercase tracking-wider">Sin stock</span>';

    return '' +
      '<article class="product-item group bg-surface-elevated border border-titanium-border hover:border-primary/60 transition-colors duration-300 flex flex-col" data-category="' + esc(p.categoria) + '">' +
        '<a href="' + url + '" class="block" tabindex="-1" aria-hidden="true">' +
          '<div class="relative w-full aspect-square bg-surface-container-lowest overflow-hidden border-b border-titanium-border">' +
            '<div class="absolute inset-0 radial-vitrine"></div>' +
            '<img class="relative z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" src="' + img(v.imagenes[0]) + '" alt="' + esc(p.nombre) + '" onerror="Epsilon.imgFallback(this)">' +
            '<div class="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-surface-base/90 border border-titanium-border backdrop-blur-sm">' + badgeStock + '</div>' +
            '<div class="absolute top-4 right-4 z-20 px-2 py-1 bg-surface-base/90 border border-titanium-border backdrop-blur-sm">' +
              '<span class="font-label-caps text-label-caps text-platinum-muted uppercase">' + esc(p.etiqueta) + '</span></div>' +
            (precio !== null && promoActiva() ? '<div class="absolute bottom-4 left-4 z-20">' + badgePromo() + '</div>' : '') +
          '</div>' +
        '</a>' +
        '<div class="p-6 flex-1">' +
          swatches +
          '<h3 class="font-display text-title-editorial text-on-surface mb-2"><a href="' + url + '" class="hover:text-primary transition-colors">' + esc(p.nombre) + '</a></h3>' +
          '<p class="font-body-sm text-body-sm text-platinum-muted line-clamp-3 leading-relaxed font-light">' + esc(p.resumen) + '</p>' +
        '</div>' +
        '<div class="p-6 pt-5 border-t border-titanium-border/40 flex items-center justify-between gap-3">' +
          '<div><span class="font-label-caps text-label-caps text-platinum-muted block uppercase">' + (precio !== null && promoActiva() ? 'Precio ' + esc(CONFIG.promo.nombre) : 'Precio') + '</span>' +
          (precio !== null && promoActiva() ? '<span class="block font-body-sm text-xs text-platinum-muted line-through">' + fmt(precio) + '</span>' : '') +
          '<span class="font-label-currency text-label-currency text-primary font-medium">' + (precio === null ? 'Consultar' : fmt(precioFinal(precio))) + '</span></div>' +
          (compact ? '<a href="' + url + '" class="' + BTN + '">Ver detalle<span class="material-symbols-outlined text-sm">arrow_forward</span></a>' : accionCard(p, false)) +
        '</div>' +
      '</article>';
  }

  /* ───────────────────────────── CARRITO ───────────────────────────── */
  var carrito = cargar();       // [{p: idProducto, v: idVariante, q: cantidad, c: true si entró por el combo}]
  var upsellVar = {};           // id de producto recomendado -> id de variante elegida en su tarjeta
  var drawer, backdrop, toastEl, toastMsg, ultimoFoco = null, toastTimer = null;

  function cargar() {
    try {
      var arr = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '[]');
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (i) { return i && typeof i.p === 'string' && typeof i.v === 'string' && i.q > 0; })
        .map(function (i) { return { p: i.p, v: i.v, q: Math.min(99, Math.floor(i.q)), c: !!i.c }; });
    } catch (e) { return []; }
  }
  function guardar() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(carrito)); } catch (e) {}
  }

  // Convierte lo guardado en líneas completas, siempre con datos y precios actuales del catálogo.
  function upsellActivo() { return !!(CONFIG.upsell && CONFIG.upsell.activo); }
  function esRecomendado(pid) { return upsellActivo() && CONFIG.upsell.productosRecomendados.indexOf(pid) !== -1; }
  // Cualquier producto "normal" (que no entró por el combo) dispara el upsell.
  function hayDisparador() {
    if (!upsellActivo()) return false;
    return carrito.some(function (i) {
      if (i.c) return false;
      var p = getProducto(i.p);
      if (!p) return false;
      var v = getVariante(p, i.v);
      return precioDe(p, v) !== null && v.stock !== false;
    });
  }
  // Precio combo = descuento extra del upsell (ver CONFIG.upsell.acumulaPromo).
  function precioCombo(lista) {
    var k = (100 - CONFIG.upsell.descuento) / 100;
    if (CONFIG.upsell.acumulaPromo) return Math.round(precioFinal(lista) * k);
    return Math.min(precioFinal(lista), Math.round(lista * k));
  }
  function lineas() {
    var out = [];
    var combosOk = hayDisparador();
    carrito.forEach(function (i) {
      var p = getProducto(i.p);
      if (!p) return;
      var v = getVariante(p, i.v);
      var price = precioDe(p, v);
      if (price === null || v.stock === false) return;
      var combo = !!(i.c && combosOk && esRecomendado(p.id));
      out.push({
        key: i.p + '|' + i.v + (i.c ? '|c' : ''), p: p, v: v, q: i.q, combo: combo,
        lista: price, price: combo ? precioCombo(price) : precioFinal(price), title: titulo(p, v)
      });
    });
    return out;
  }

  function addToCart(pid, vid) {
    var p = getProducto(pid);
    if (!p) return;
    var v = getVariante(p, vid);
    if (precioDe(p, v) === null || v.stock === false) return;
    var found = null;
    carrito.forEach(function (i) { if (i.p === p.id && i.v === v.id) found = i; });
    if (found) found.q = Math.min(99, found.q + 1); else carrito.push({ p: p.id, v: v.id, q: 1 });
    guardar();
    renderCart();
    showToast('Agregado al carrito: ' + titulo(p, v));
    openCart();
  }
  function changeQty(key, delta) {
    var parts = key.split('|'), esC = parts[2] === 'c';
    carrito.forEach(function (i) { if (i.p === parts[0] && i.v === parts[1] && !!i.c === esC) i.q += delta; });
    carrito = carrito.filter(function (i) { return i.q > 0; }).map(function (i) {
      i.q = Math.min(i.c ? CONFIG.upsell.maxPorPedido : 99, i.q);
      return i;
    });
    guardar(); renderCart();
  }
  function removeFromCart(key) {
    var parts = key.split('|'), esC = parts[2] === 'c';
    carrito = carrito.filter(function (i) { return !(i.p === parts[0] && i.v === parts[1] && !!i.c === esC); });
    guardar(); renderCart();
  }

  /* ── Upsell: bloque "sumá a tu pedido" justo antes del botón de WhatsApp ── */
  function upsellDisponibles() {
    if (!upsellActivo() || !hayDisparador()) return [];
    var out = [];
    CONFIG.upsell.productosRecomendados.forEach(function (pid) {
      if (out.length >= CONFIG.upsell.maxTarjetas) return;
      var p = getProducto(pid);
      if (!p) return;
      if (carrito.some(function (i) { return i.p === p.id; })) return;   // ya lo tiene en el carrito
      var vars = p.variantes.filter(function (v) { return v.stock !== false && precioDe(p, v) !== null; });
      if (vars.length) out.push({ p: p, vars: vars });
    });
    return out;
  }
  function variantePara(up) {
    return up.vars.filter(function (x) { return x.id === upsellVar[up.p.id]; })[0] || up.vars[0];
  }
  function renderUpsell() {
    var box = document.getElementById('cart-upsell');
    if (!box) return;
    var ups = upsellDisponibles();
    if (!ups.length) { box.innerHTML = ''; return; }
    var cards = ups.map(function (up) {
      var v = variantePara(up);
      upsellVar[up.p.id] = v.id;
      var lista = precioDe(up.p, v), comboPrecio = precioCombo(lista);
      var texto = (CONFIG.upsell.textos && CONFIG.upsell.textos[up.p.id]) || CONFIG.upsell.texto;
      var swatches = up.vars.length > 1
        ? '<div class="flex items-center gap-1.5" role="radiogroup" aria-label="Elegir color">' + up.vars.map(function (x) {
            var on = x.id === v.id;
            return '<button type="button" role="radio" aria-checked="' + on + '" data-upsell-var="' + esc(up.p.id + '|' + x.id) + '" aria-label="' + esc(x.nombre) + '" title="' + esc(x.nombre) + '" class="w-6 h-6 border ' + (on ? 'border-primary ring-1 ring-primary/60' : 'border-titanium-border') + '" style="background:' + esc(x.color) + '"></button>';
          }).join('') + '</div>'
        : '<span></span>';
      return '' +
        '<div class="p-3.5 bg-surface-card border border-champagne-gold/40 flex gap-3">' +
          '<div class="w-14 h-14 shrink-0 border border-titanium-border bg-surface-container-lowest overflow-hidden">' +
            '<img class="w-full h-full object-cover" src="' + img(v.imagenes[0]) + '" alt="' + esc(titulo(up.p, v)) + '" onerror="Epsilon.imgFallback(this)"></div>' +
          '<div class="flex-1 min-w-0">' +
            '<span class="font-label-caps text-label-caps text-champagne-gold uppercase block mb-1">✦ Combo · ' + CONFIG.upsell.descuento + '% OFF</span>' +
            '<p class="font-body-sm text-xs text-on-surface leading-snug">' + esc(texto) + ' ' +
              '<span class="text-primary font-semibold whitespace-nowrap">' + (comboPrecio < lista ? '<span class="text-platinum-muted line-through font-light mr-1">' + fmt(lista) + '</span>' : '') + fmt(comboPrecio) + '</span></p>' +
            '<div class="flex items-center justify-between gap-3 mt-2.5">' + swatches +
              '<button type="button" data-upsell-add="' + esc(up.p.id) + '" class="px-3.5 py-2 border border-primary/60 text-primary hover:bg-primary-container hover:text-on-primary-container hover:border-primary transition-colors flex items-center gap-1.5 font-label-caps text-label-caps uppercase active:scale-95 whitespace-nowrap">' +
                '<span class="material-symbols-outlined text-sm">add</span><span>Agregar</span></button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');
    box.innerHTML = '<div class="space-y-2 max-h-56 overflow-y-auto custom-scrollbar">' + cards + '</div>';
  }
  function addCombo(pid) {
    var up = upsellDisponibles().filter(function (u) { return u.p.id === pid; })[0];
    if (!up) return;
    var v = variantePara(up);
    carrito.push({ p: up.p.id, v: v.id, q: 1, c: true });
    guardar();
    renderCart();
    showToast('Combo agregado: ' + titulo(up.p, v));
  }

  function renderCart() {
    var ls = lineas();
    var count = ls.reduce(function (a, l) { return a + l.q; }, 0);
    var total = ls.reduce(function (a, l) { return a + l.price * l.q; }, 0);
    var totalLista = ls.reduce(function (a, l) { return a + l.lista * l.q; }, 0);

    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    var sub = document.getElementById('cart-subtotal'), tot = document.getElementById('cart-total');
    if (sub) sub.textContent = fmt(totalLista);
    if (tot) tot.textContent = fmt(total);
    var dRow = document.getElementById('cart-discount-row'), dVal = document.getElementById('cart-discount');
    if (dRow) {
      var hayDto = totalLista > total;
      var hayCombo = ls.some(function (l) { return l.combo; });
      dRow.classList.toggle('hidden', !hayDto);
      if (dVal) dVal.textContent = '− ' + fmt(totalLista - total);
      var dLab = document.getElementById('cart-discount-label');
      if (dLab) dLab.textContent = promoActiva()
        ? 'Descuento ' + CONFIG.promo.nombre + (hayCombo ? ' + combo' : ' (' + CONFIG.promo.porcentaje + '%)')
        : 'Descuento combo';
    }
    renderUpsell();

    var box = document.getElementById('cart-items-container');
    var btn = document.getElementById('whatsapp-checkout-btn');
    if (!box) return;
    btn.disabled = ls.length === 0;

    if (ls.length === 0) {
      box.innerHTML =
        '<div class="text-center py-16 text-platinum-muted">' +
          '<span class="material-symbols-outlined text-4xl mb-2 text-titanium-border">shopping_basket</span>' +
          '<p class="font-body-md text-body-md font-light">Tu carrito está vacío.</p>' +
          '<a href="' + (document.getElementById('catalogo') ? '#catalogo' : 'index.html#catalogo') + '" data-cart-close class="font-label-caps text-label-caps text-primary tracking-widest mt-3 inline-block uppercase hover:underline">Ver el catálogo</a>' +
        '</div>';
      return;
    }
    box.innerHTML = ls.map(function (l) {
      var url = productUrl(l.p.id, l.p.variantes.length > 1 ? l.v.id : null);
      return '' +
        '<div class="p-3.5 bg-surface-card border border-titanium-border flex items-center gap-3">' +
          '<a href="' + url + '" class="w-14 h-14 shrink-0 border border-titanium-border bg-surface-container-lowest overflow-hidden">' +
            '<img class="w-full h-full object-cover" src="' + img(l.v.imagenes[0]) + '" alt="" onerror="Epsilon.imgFallback(this)"></a>' +
          '<div class="flex-1 min-w-0">' +
            '<a href="' + url + '" class="font-display text-body-md text-on-surface leading-snug line-clamp-2 hover:text-primary transition-colors">' + esc(l.title) + '</a>' +
            '<span class="font-body-sm text-champagne-gold font-medium block mt-0.5">' + (l.price < l.lista ? '<span class="text-platinum-muted line-through text-xs font-light mr-1.5">' + fmt(l.lista * l.q) + '</span>' : '') + fmt(l.price * l.q) + (l.q > 1 ? ' <span class="text-platinum-muted font-light">(' + l.q + ' × ' + fmt(l.price) + ')</span>' : '') + '</span>' +
            (l.combo ? '<span class="font-label-caps text-label-caps text-champagne-light uppercase block mt-0.5">✦ Precio combo</span>' : '') +
          '</div>' +
          '<div class="flex items-center border border-titanium-border bg-surface-elevated">' +
            '<button type="button" data-qty="-1" data-key="' + esc(l.key) + '" aria-label="Quitar una unidad" class="w-7 h-7 text-platinum-muted hover:text-on-surface">−</button>' +
            '<span class="font-body-sm text-xs font-semibold w-6 text-center">' + l.q + '</span>' +
            '<button type="button" data-qty="1" data-key="' + esc(l.key) + '" aria-label="Agregar una unidad" class="w-7 h-7 text-platinum-muted hover:text-on-surface">+</button>' +
          '</div>' +
          '<button type="button" data-remove="' + esc(l.key) + '" aria-label="Eliminar del carrito" class="text-platinum-muted hover:text-error transition-colors">' +
            '<span class="material-symbols-outlined text-lg">delete</span></button>' +
        '</div>';
    }).join('');
  }

  function checkout() {
    var ls = lineas();
    if (!ls.length) return;
    var total = 0, totalLista = 0;
    var txt = ['Hola ' + CONFIG.tienda + '! Quisiera encargar las siguientes piezas:', ''];
    ls.forEach(function (l) {
      total += l.price * l.q;
      totalLista += l.lista * l.q;
      txt.push('• ' + l.q + 'x ' + l.title + ' — ' + fmt(l.price * l.q) + (l.combo ? ' (precio combo)' : ''));
      var u = absUrl(productUrl(l.p.id, l.p.variantes.length > 1 ? l.v.id : null));
      if (u) txt.push('  ' + u);
    });
    if (totalLista > total) {
      var inc = [];
      if (promoActiva()) inc.push('Promo ' + CONFIG.promo.nombre + ' ' + CONFIG.promo.porcentaje + '% OFF');
      if (ls.some(function (l) { return l.combo; })) inc.push('combo ' + CONFIG.upsell.descuento + '% OFF');
      txt.push('', 'Incluye ' + inc.join(' + ') + ' (ahorro: ' + fmt(totalLista - total) + ').');
    }
    txt.push('', 'Total estimado: ' + fmt(total), '', 'Por favor, coordinemos forma de pago y despacho.');
    window.open(waLink(txt.join('\n')), '_blank', 'noopener');
  }

  function openCart() {
    if (!drawer) return;
    ultimoFoco = document.activeElement;
    drawer.inert = false;
    drawer.classList.remove('translate-x-full');
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    var c = document.getElementById('cart-close-btn');
    if (c) c.focus();
  }
  function closeCart() {
    if (!drawer) return;
    drawer.classList.add('translate-x-full');
    drawer.inert = true;
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
    if (ultimoFoco && ultimoFoco.focus) { try { ultimoFoco.focus(); } catch (e) {} }
  }
  function showToast(msg) {
    if (!toastEl) return;
    toastMsg.textContent = msg;
    toastEl.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
    }, 3000);
  }

  /* ─────────────── UI COMÚN (carrito lateral, toast, WhatsApp flotante) ─────────────── */
  function mountUI() {
    var wa = waLink('Hola ' + CONFIG.tienda + ', me gustaría recibir atención personalizada sobre sus relojes y joyas.');
    document.body.insertAdjacentHTML('beforeend',
      '<aside id="cart-drawer" role="dialog" aria-modal="true" aria-label="Tu pedido" class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-elevated border-l border-titanium-border shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col" inert>' +
        '<div class="p-6 border-b border-titanium-border flex items-center justify-between">' +
          '<div class="flex items-center gap-2"><span class="material-symbols-outlined text-primary">shopping_bag</span>' +
          '<h3 class="font-display text-title-editorial text-on-surface">Tu pedido (<span data-cart-count>0</span>)</h3></div>' +
          '<button type="button" id="cart-close-btn" data-cart-close aria-label="Cerrar carrito" class="text-platinum-muted hover:text-on-surface transition-colors p-1"><span class="material-symbols-outlined text-2xl">close</span></button>' +
        '</div>' +
        '<div id="cart-items-container" class="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar"></div>' +
        '<div class="p-6 border-t border-titanium-border bg-surface-base space-y-4">' +
          '<div class="space-y-2">' +
            '<div class="flex justify-between font-body-sm text-platinum-muted"><span>Subtotal</span><span id="cart-subtotal">$ 0</span></div>' +
            '<div id="cart-discount-row" class="hidden flex justify-between font-body-sm text-champagne-light"><span id="cart-discount-label">Descuento ' + esc(CONFIG.promo.nombre) + ' (' + CONFIG.promo.porcentaje + '%)</span><span id="cart-discount">− $ 0</span></div>' +
            '<div class="flex justify-between font-body-sm text-platinum-muted"><span>Entrega / Envío</span><span class="text-primary font-medium">A convenir</span></div>' +
            '<div class="flex justify-between font-display text-headline-sm text-on-surface pt-2 border-t border-titanium-border"><span>Total</span><span class="text-primary" id="cart-total">$ 0</span></div>' +
          '</div>' +
          '<div id="cart-upsell"></div>' +
          '<button type="button" id="whatsapp-checkout-btn" class="w-full py-4 bg-primary-container text-on-primary-container font-label-caps text-label-caps tracking-widest uppercase hover:bg-primary-container/85 border border-primary/40 transition-all flex items-center justify-center gap-2 font-semibold active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed">' +
            '<span class="material-symbols-outlined text-lg">chat</span><span>Enviar pedido por WhatsApp</span></button>' +
          '<p class="font-body-sm text-center text-platinum-muted text-xs font-light">Se abrirá WhatsApp con tu pedido ya armado para coordinar pago y envío.</p>' +
        '</div>' +
      '</aside>' +
      '<div id="cart-backdrop" data-cart-close class="fixed inset-0 bg-surface-base/80 backdrop-blur-sm z-40 hidden"></div>' +
      '<a href="' + wa + '" target="_blank" rel="noopener noreferrer" aria-label="Atención personalizada por WhatsApp" class="fixed bottom-5 right-5 z-30 flex items-center gap-3 p-3 bg-surface-elevated border border-titanium-border hover:border-primary/80 transition-colors shadow-2xl backdrop-blur-md active:scale-95">' +
        '<div class="relative w-8 h-8 rounded-full bg-whatsapp-green/20 flex items-center justify-center text-whatsapp-green"><span class="material-symbols-outlined text-lg">chat</span>' +
        '<span class="absolute top-0 right-0 w-2 h-2 rounded-full bg-whatsapp-green"></span></div>' +
        '<div class="hidden sm:block text-left pr-2"><span class="font-label-caps text-label-caps text-primary block">WhatsApp</span>' +
        '<span class="font-body-sm text-on-surface text-xs font-medium">Atención personalizada 1 a 1</span></div></a>' +
      '<div id="toast" role="status" aria-live="polite" class="fixed bottom-5 left-5 z-[60] max-w-[calc(100%-2.5rem)] transform translate-y-4 opacity-0 pointer-events-none transition-all duration-300 bg-surface-elevated border border-primary text-on-surface px-5 py-3.5 flex items-center gap-3 shadow-2xl">' +
        '<span class="material-symbols-outlined text-emerald-stock">check_circle</span><span class="font-body-sm text-body-sm" id="toast-message"></span></div>'
    );
    drawer = document.getElementById('cart-drawer');
    backdrop = document.getElementById('cart-backdrop');
    toastEl = document.getElementById('toast');
    toastMsg = document.getElementById('toast-message');
    document.getElementById('whatsapp-checkout-btn').addEventListener('click', checkout);
  }

  /* ─────────────── CARTEL DE BIENVENIDA NAVIDEÑO ─────────────── */
  function mostrarBienvenida(opts) {
    opts = opts || {};
    if (!promoActiva() || document.getElementById('promo-modal')) return;
    try { if (sessionStorage.getItem(CONFIG.promo.sessionKey)) return; sessionStorage.setItem(CONFIG.promo.sessionKey, '1'); } catch (e) {}
    var pct = CONFIG.promo.porcentaje;
    var destino = opts.irA || '#catalogo';

    setTimeout(function () {
      var previo = document.activeElement;
      var m = document.createElement('div');
      m.id = 'promo-modal';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-labelledby', 'promo-titulo');
      m.className = 'fixed inset-0 z-[70] flex items-center justify-center p-5';
      m.innerHTML =
        '<div data-promo-close class="absolute inset-0 bg-surface-base/80 backdrop-blur-sm"></div>' +
        '<div class="nav-modal-in navidad-linea relative w-full max-w-md max-h-full overflow-y-auto bg-surface-elevated border border-champagne-gold/50 px-7 py-10 text-center">' +
          '<span class="nav-sparkle" style="top:22px;left:26px;font-size:14px">✦</span>' +
          '<span class="nav-sparkle" style="top:60px;right:56px;font-size:10px;animation-delay:1s">✦</span>' +
          '<span class="nav-sparkle" style="bottom:70px;left:34px;font-size:9px;animation-delay:2s">✦</span>' +
          '<span class="nav-sparkle" style="bottom:36px;right:30px;font-size:13px;animation-delay:.6s">✦</span>' +
          '<button type="button" data-promo-close aria-label="Cerrar" class="absolute top-3 right-3 p-1 text-platinum-muted hover:text-on-surface transition-colors"><span class="material-symbols-outlined text-2xl">close</span></button>' +
          '<div class="flex justify-center mb-5"><span class="logo-navidad"><img src="' + CONFIG.carpetaImagenes + 'logo.png" alt="' + esc(CONFIG.tienda) + '" class="w-16 h-16 rounded-full border border-primary/50 p-0.5 object-cover" onerror="this.parentNode.style.display=\'none\'"></span></div>' +
          '<span class="font-label-caps text-label-caps text-champagne-gold tracking-widest uppercase block mb-3">' + esc(CONFIG.promo.nombre) + ' en ' + esc(CONFIG.tienda) + '</span>' +
          '<h2 id="promo-titulo" class="font-display text-headline-md text-on-surface mb-4">Felices Fiestas</h2>' +
          '<div class="font-display italic text-5xl text-primary leading-none">' + pct + '% OFF</div>' +
          '<p class="font-label-caps text-label-caps text-on-surface uppercase mt-3 mb-5 tracking-widest">en todos los productos</p>' +
          '<p class="font-body-md text-body-md text-platinum-muted font-light mb-7">Esta Navidad queremos acompañarte en cada regalo. Elegí tu reloj o joya favorita y el descuento se aplica automáticamente en tu carrito.</p>' +
          '<div class="flex flex-col gap-3">' +
            '<a href="' + esc(destino) + '" data-promo-close class="w-full py-3.5 bg-primary-container text-on-primary-container border border-primary/40 hover:bg-primary-container/85 font-label-caps text-label-caps tracking-widest uppercase font-semibold transition-colors active:scale-95">Ver productos</a>' +
            '<button type="button" data-promo-close class="w-full py-3.5 border border-titanium-border text-platinum-muted hover:text-on-surface hover:border-primary font-label-caps text-label-caps tracking-widest uppercase transition-colors">Seguir navegando</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(m);
      document.body.style.overflow = 'hidden';

      function cerrar() {
        document.removeEventListener('keydown', teclas);
        m.remove();
        document.body.style.overflow = '';
        if (previo && previo.focus) { try { previo.focus(); } catch (e) {} }
      }
      function teclas(e) {
        if (e.key === 'Escape') { cerrar(); return; }
        if (e.key !== 'Tab') return;
        var f = m.querySelectorAll('a[href], button');
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
      m.addEventListener('click', function (e) { if (e.target.closest('[data-promo-close]')) cerrar(); });
      document.addEventListener('keydown', teclas);
      var cta = m.querySelector('a[data-promo-close]');
      if (cta) cta.focus();
    }, 700);
  }

  function init() {
    mountUI();
    renderCart();

    document.addEventListener('click', function (e) {
      var t = e.target;
      var add = t.closest('[data-add]');
      if (add) { e.preventDefault(); addToCart(add.getAttribute('data-add'), add.getAttribute('data-v')); return; }
      if (t.closest('[data-cart-open]')) { openCart(); return; }
      var qty = t.closest('[data-qty]');
      if (qty) { changeQty(qty.getAttribute('data-key'), parseInt(qty.getAttribute('data-qty'), 10)); return; }
      var uv = t.closest('[data-upsell-var]');
      if (uv) { var pv = uv.getAttribute('data-upsell-var').split('|'); upsellVar[pv[0]] = pv[1]; renderUpsell(); return; }
      var ua = t.closest('[data-upsell-add]');
      if (ua) { addCombo(ua.getAttribute('data-upsell-add')); return; }
      var rm = t.closest('[data-remove]');
      if (rm) { removeFromCart(rm.getAttribute('data-remove')); return; }
      if (t.closest('[data-cart-close]')) closeCart();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && !drawer.classList.contains('translate-x-full')) closeCart();
    });
    // Si el carrito cambia en otra pestaña, se sincroniza.
    window.addEventListener('storage', function (e) {
      if (e.key === CONFIG.storageKey) { carrito = cargar(); renderCart(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* ───────────────────────────── API PÚBLICA ───────────────────────────── */
  global.Epsilon = {
    CONFIG: CONFIG, CATEGORIAS: CATEGORIAS, PRODUCTOS: PRODUCTOS, CONSULTAR: CONSULTAR,
    getProducto: getProducto, getVariante: getVariante, indexVariante: indexVariante,
    precioDe: precioDe, promoActiva: promoActiva, precioFinal: precioFinal, badgePromo: badgePromo, mostrarBienvenida: mostrarBienvenida, hayStock: hayStock, titulo: titulo, catNombre: catNombre,
    similares: similares, cardHTML: cardHTML,
    fmt: fmt, img: img, imgFallback: imgFallback, esc: esc,
    productUrl: productUrl, absUrl: absUrl, waLink: waLink,
    addToCart: addToCart, openCart: openCart, closeCart: closeCart, showToast: showToast
  };
})(window);
