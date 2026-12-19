/*
  LINKS DE MALACA MUSIC LAB
  Este es el único archivo que hay que editar para cambiar la página.

  - Las fechas van así: "2026-12-04T23:59:00-06:00" (año-mes-día T hora, hora de CDMX).
  - Para apagar un bloque: activo: false.
  - "destacado" cambia solo a "despues" cuando pasa su fecha de cierre (si no hay "despues", se oculta).
  - "evento" se oculta solo 3 horas después de su fecha.
  - Si una fecha queda vacía (""), el bloque se muestra sin cuenta regresiva ni fecha.
  - El último video de YouTube NO se edita aquí: se actualiza solo (ver video.json).
*/
window.MALACA = {
  nombre: "Malaca Music Lab",
  descripcion: "Ableton Live, Push y Move <em>en español</em>, con Ernesto Malaca desde Ciudad de México.",
  logo: "img/logo.webp", // vacío = sin logo
  sello: { imagen: "img/ableton-certified-trainer-blanco.svg", texto: "Ableton Certified Trainer" },

  redes: [
    { red: "instagram", url: "https://instagram.com/malacamusic", nombre: "Instagram @malacamusic (Ernesto)" },
    { red: "instagram", url: "https://instagram.com/malacamusiclab", nombre: "Instagram @malacamusiclab" },
    { red: "youtube", url: "https://youtube.com/@malacamusiclab" },
    { red: "tiktok", url: "https://tiktok.com/@malacamusiclab" },
    { red: "whatsapp", url: "https://wa.me/525518047945" }
  ],

  // El bloque blanco, hasta arriba
  destacado: {
    activo: true,
    enfoque: true, // al entrar, la página se desliza sola hasta este bloque
    marca: { imagen: "img/ableton-para-la-educacion.png", texto: "Ableton para la educación" },
    etiqueta: "Volvieron los cupones",
    // {cambio} es el número que se tacha y se transforma (de -> a)
    titulo: "Ableton Live {cambio} Suite <em>a precio de locura</em>",
    cambio: { de: "12", a: "13" },
    texto: "Última oportunidad del año: llenas el formulario y tu código llega al momento por correo y WhatsApp. <em>Hasta el 31 de diciembre.</em>",
    moneda: "USD",
    precios: [
      { nombre: "Comprar", detalle: "Licencia completa", antes: 749, ahora: 168, pide: "Pedir cupón" },
      { nombre: "Actualizar", detalle: "Desde una Suite anterior", antes: 229, ahora: 90, aprox: true, pide: "Pedir cupón" }
    ],
    // Aviso con reloj, arriba del regalo (vacío = no se muestra)
    aviso: "",
    regalo: "Con Live 12 Suite, la actualización a <em>Live 13</em> va de regalo cuando salga.",
    boton: "Pedir mi cupón",
    url: "https://forms.gle/LKuNebaq8XGT9iuUA",
    cierre: "2026-12-31T23:59:00-06:00",
    nota: "Para estudiantes de Latinoamérica que puedan comprobarlo. Aplican restricciones.",

    // Al llegar el cierre, el bloque cambia solo a esto (vacío = el bloque se oculta)
    despues: {
      etiqueta: "Lista de espera",
      texto: "La campaña cerró y <em>no hay cupones hasta nuevo aviso</em>. Regístrate para quedar en la lista de espera de novedades. Mientras tanto, sígueme en <em>@malacamusic</em>: ahí estaré publicando.",
      precios: [
        { nombre: "Comprar", detalle: "Licencia completa", antes: 749, ahora: 168, estado: "Sin cupones por ahora", pide: "Avisarme" },
        { nombre: "Actualizar", detalle: "Desde una Suite anterior", antes: 229, ahora: 90, aprox: true, estado: "Sin cupones por ahora", pide: "Avisarme" }
      ],
      regalo: "",
      boton: "Entrar a la lista de espera",
      cierre: ""
    }
  },

  // Evento de la semana (apagado por ahora)
  evento: {
    activo: false,
    etiqueta: "Zoom en vivo",
    titulo: "",
    boton: "Regístrate al zoom",
    url: "",
    fecha: ""
  },

  // Último video del canal: se llena solo desde video.json
  video: {
    activo: true,
    etiqueta: "Último video",
    canal: "https://youtube.com/@malacamusiclab"
  },

  // Curso destacado
  curso: {
    activo: true,
    etiqueta: "Nuevo curso",
    titulo: "Domina Ableton Move",
    boton: "Ver el curso",
    url: "https://www.malacamusiclab.com/dominamove",
    imagen: "img/move.jpg" // vacío = tarjeta sin portada
  },

  // Tarjetas chicas (iconos disponibles: foco, regalo, bolsa, gato, nota, video)
  tarjetas: [
    { icono: "foco", titulo: "Tips", texto: "Un tip para cada sesión", url: "https://tips.malacamusiclab.com" },
    { icono: "regalo", titulo: "Patreon gratis", texto: "3 meses de regalo", url: "https://www.patreon.com/MalacaMusicLab/redeem/941E2" },
    { icono: "bolsa", titulo: "Tienda", texto: "Herramientas para Live y Push", url: "https://malacamusiclab.gumroad.com" },
    { icono: "gato", titulo: "Malacats", texto: "Los cómics de los gatos", url: "https://malacats.malacamusiclab.com" }
  ],

  pie: {
    gatos: [
      { nombre: "Bruna", imagen: "img/bruna.webp" },
      { nombre: "Ceniza", imagen: "img/ceniza.webp" },
      { nombre: "Pandorito", imagen: "img/pandorito.webp" }
    ],
    enlace: { texto: "malacamusiclab.com", url: "https://www.malacamusiclab.com" }
  }
};
