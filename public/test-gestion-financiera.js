
const preguntas = [
    {
        texto: "Me gusta ordenar información, listas o documentos para encontrarlos fácilmente.",
        categoria: "Organización",
        area: "organizacion",
        tarjeta: {
            titulo: "Orden y organización",
            concepto: "Te interesa clasificar información y mantenerla organizada.",
            icono: "📋"
        }
    },
    {
        texto: "Me interesa trabajar con números, comparar cantidades y encontrar diferencias.",
        categoria: "Análisis numérico",
        area: "analisis",
        tarjeta: {
            titulo: "Análisis de números",
            concepto: "Te gusta comparar cantidades y reconocer diferencias.",
            icono: "📊"
        }
    },
    {
        texto: "Tengo curiosidad por aprender programas como hojas de cálculo y otras herramientas digitales.",
        categoria: "Tecnología",
        area: "tecnologia",
        tarjeta: {
            titulo: "Herramientas digitales",
            concepto: "Te interesa aprender programas para organizar información.",
            icono: "💻"
        }
    },
    {
        texto: "Me gusta proponer ideas, planificar actividades o imaginar cómo funcionaría un pequeño negocio.",
        categoria: "Emprendimiento",
        area: "emprendimiento",
        tarjeta: {
            titulo: "Ideas de negocio",
            concepto: "Te atrae proponer ideas y planificar pequeños negocios.",
            icono: "💡"
        }
    },
    {
        texto: "Cuando preparo una actividad, intento organizar los materiales, el tiempo y los gastos.",
        categoria: "Organización",
        area: "organizacion",
        tarjeta: {
            titulo: "Planificación de recursos",
            concepto: "Te gusta distribuir el tiempo, los materiales y los gastos.",
            icono: "🗂️"
        }
    },
    {
        texto: "Me resulta interesante revisar tablas o gráficos y pensar qué significan los datos.",
        categoria: "Análisis numérico",
        area: "analisis",
        tarjeta: {
            titulo: "Interpretación de datos",
            concepto: "Te interesa comprender la información de tablas y gráficos.",
            icono: "📈"
        }
    },
    {
        texto: "Disfruto descubrir cómo funcionan las aplicaciones o encontrar maneras digitales de hacer tareas.",
        categoria: "Tecnología",
        area: "tecnologia",
        tarjeta: {
            titulo: "Uso de tecnología",
            concepto: "Te gusta explorar aplicaciones que facilitan las tareas.",
            icono: "💻"
        }
    },
    {
        texto: "Me gusta comparar opciones antes de decidir en qué utilizar recursos limitados.",
        categoria: "Análisis y decisiones",
        area: "analisis",
        tarjeta: {
            titulo: "Toma de decisiones",
            concepto: "Te interesa comparar opciones antes de utilizar recursos.",
            icono: "⚖️"
        }
    },
    {
        texto: "Me interesa imaginar un producto o servicio y pensar cómo organizar un proyecto para ofrecerlo.",
        categoria: "Emprendimiento",
        area: "emprendimiento",
        tarjeta: {
            titulo: "Proyectos y emprendimiento",
            concepto: "Te atrae organizar ideas para ofrecer productos o servicios.",
            icono: "🚀"
        }
    },
    {
        texto: "Me esfuerzo por revisar los detalles y comprobar que los registros o cálculos estén ordenados.",
        categoria: "Organización",
        area: "organizacion",
        tarjeta: {
            titulo: "Revisión de registros",
            concepto: "Te importa comprobar cálculos y mantener registros ordenados.",
            icono: "✅"
        }
    }
];


const opciones = [
    {
        texto: "No me identifica",
        valor: 0
    },
    {
        texto: "Me identifica poco",
        valor: 1
    },
    {
        texto: "Me identifica bastante",
        valor: 2
    },
    {
        texto: "Me identifica mucho",
        valor: 3
    }
];


const areas = {
    organizacion: {
        titulo: "Organización y planificación",
        icono: "📋",
        descripcion:
            "Te llaman la atención el orden, la planificación y el cuidado de los detalles. Puedes explorar cómo se organizan documentos, registros y presupuestos."
    },

    analisis: {
        titulo: "Análisis numérico y decisiones",
        icono: "📊",
        descripcion:
            "Te interesa comparar información y comprender qué muestran las cantidades. Puedes explorar ejercicios de presupuestos, costos y lectura de gráficos."
    },

    tecnologia: {
        titulo: "Herramientas digitales",
        icono: "💻",
        descripcion:
            "Sientes curiosidad por utilizar tecnología para resolver tareas. Puedes practicar con hojas de cálculo, tablas y herramientas digitales de organización."
    },

    emprendimiento: {
        titulo: "Emprendimiento y proyectos",
        icono: "💡",
        descripcion:
            "Te interesan las ideas, los proyectos y cómo convertirlos en planes. Puedes explorar actividades de emprendimiento, estimación de costos y planificación."
    }
};


const zonaTest = document.getElementById("test-vocacional");
const formulario = document.getElementById("form-test");

const datosCorreoTest = document.getElementById("datos-correo-test");
const campoNombre = document.getElementById("nombre-estudiante");
const campoCorreo = document.getElementById("correo-estudiante");
const aceptacionCorreo = document.getElementById("aceptacion-correo");
const botonIniciarTest = document.getElementById("btn-iniciar-test");

const progresoContenedor = document.querySelector(".progreso-contenedor");

const contenedorPregunta = document.getElementById("pregunta-actual");

const numeroPregunta = document.getElementById("numero-pregunta");
const indicadorPaso = document.getElementById("indicador-paso");

const barraProgreso = document.getElementById("barra-progreso");
const rellenoProgreso = document.getElementById("barra-progreso-relleno");

const porcentajeProgreso = document.getElementById("progreso-porcentaje");
const textoProgreso = document.getElementById("progreso-texto");

const mensajeValidacion = document.getElementById("mensaje-validacion");

const botonAnterior = document.getElementById("btn-anterior");
const botonSiguiente = document.getElementById("btn-siguiente");
const botonResultado = document.getElementById("btn-resultado");
const botonRepetir = document.getElementById("btn-repetir");

const seccionResultado = document.getElementById("resultado-test");

const contenedorTarjetas = document.getElementById("tarjetas-intereses");


let preguntaActual = 0;

let respuestas = Array(preguntas.length).fill(null);

let nombreEstudiante = "";

let correoEstudiante = "";

function iniciarTest() {

    campoNombre.value = campoNombre.value.trim();

    if (!campoNombre.checkValidity()) {
        campoNombre.reportValidity();
        return;
    }

    campoCorreo.value = campoCorreo.value.trim();

    if (!campoCorreo.checkValidity()) {
        campoCorreo.reportValidity();
        return;
    }

    aceptacionCorreo.setCustomValidity("");

    if (!aceptacionCorreo.checked) {
        aceptacionCorreo.setCustomValidity(
            "Debes aceptar el aviso sobre el uso de tu correo para continuar."
        );

        aceptacionCorreo.reportValidity();
        return;
    }


    nombreEstudiante = campoNombre.value;
    correoEstudiante = campoCorreo.value;

    preguntaActual = 0;
    respuestas = Array(preguntas.length).fill(null);

    datosCorreoTest.hidden = true;
    progresoContenedor.hidden = false;
    formulario.hidden = false;

    mostrarPregunta();

    zonaTest.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


function crearPregunta(indice) {
    const pregunta = preguntas[indice];

    const tarjeta = document.createElement("fieldset");
    tarjeta.className = "pregunta-test";
    tarjeta.id = `tarjeta-pregunta-${indice + 1}`;

    const encabezado = document.createElement("legend");
    encabezado.className = "cabecera-pregunta";

    const numero = document.createElement("span");
    numero.className = "numero-pregunta";
    numero.textContent = String(indice + 1).padStart(2, "0");
    numero.setAttribute("aria-hidden", "true");

    const bloqueTexto = document.createElement("span");
    bloqueTexto.className = "bloque-texto-pregunta";

    const titulo = document.createElement("span");
    titulo.className = "texto-pregunta";
    titulo.id = "titulo-pregunta-actual";
    titulo.textContent = pregunta.texto;
    titulo.tabIndex = -1;

    const categoria = document.createElement("span");
    categoria.className = "categoria-pregunta";
    categoria.textContent = pregunta.categoria;

    bloqueTexto.append(titulo, categoria);
    encabezado.append(numero, bloqueTexto);

    tarjeta.append(encabezado);

    const instruccion = document.createElement("p");
    instruccion.className = "instruccion-pregunta";
    instruccion.textContent =
        "Selecciona una opción para continuar.";

    tarjeta.append(instruccion);

    const opcionesGrupo = document.createElement("div");
    opcionesGrupo.className = "opciones-pregunta";

    opciones.forEach((opcion) => {
        const etiqueta = document.createElement("label");
        etiqueta.className = "opcion-respuesta";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "respuesta";
        input.value = String(opcion.valor);

        input.checked = respuestas[indice] === opcion.valor;

        input.setAttribute(
            "aria-label",
            opcion.texto
        );

        const textoOpcion = document.createElement("span");
        textoOpcion.textContent = opcion.texto;

        etiqueta.append(input, textoOpcion);
        opcionesGrupo.append(etiqueta);
    });

    tarjeta.append(opcionesGrupo);

    return tarjeta;
}


function mostrarPregunta() {
    contenedorPregunta.replaceChildren();

    const tarjeta = crearPregunta(preguntaActual);

    contenedorPregunta.append(tarjeta);

    numeroPregunta.textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    indicadorPaso.textContent =
        `${String(preguntaActual + 1).padStart(2, "0")} / ${String(preguntas.length).padStart(2, "0")}`;

    botonAnterior.disabled = preguntaActual === 0;

    const esUltimaPregunta =
        preguntaActual === preguntas.length - 1;

    botonSiguiente.hidden = esUltimaPregunta;
    botonResultado.hidden = !esUltimaPregunta;

    mensajeValidacion.hidden = true;

    actualizarProgreso();
}


function actualizarProgreso() {
    const respondidas = respuestas.filter(
        respuesta => respuesta !== null
    ).length;

    const porcentaje = Math.round(
        (respondidas / preguntas.length) * 100
    );

    rellenoProgreso.style.width = `${porcentaje}%`;

    porcentajeProgreso.textContent = `${porcentaje}%`;

    textoProgreso.textContent =
        `Has respondido ${respondidas} de ${preguntas.length} preguntas.`;

    barraProgreso.setAttribute(
        "aria-valuenow",
        String(respondidas)
    );
}


formulario.addEventListener("change", (evento) => {
    const elemento = evento.target;

    if (
        elemento instanceof HTMLInputElement &&
        elemento.type === "radio" &&
        elemento.name === "respuesta"
    ) {
        respuestas[preguntaActual] = Number(elemento.value);

        mensajeValidacion.hidden = true;

        actualizarProgreso();
    }
});


function tieneRespuesta() {
    if (respuestas[preguntaActual] === null) {
        mensajeValidacion.textContent =
            "Selecciona una respuesta antes de continuar.";

        mensajeValidacion.hidden = false;

        const primeraOpcion = contenedorPregunta.querySelector(
            'input[name="respuesta"]'
        );

        if (primeraOpcion) {
            primeraOpcion.focus();
        }

        return false;
    }

    mensajeValidacion.hidden = true;

    return true;
}

botonIniciarTest.addEventListener("click", iniciarTest);

botonSiguiente.addEventListener("click", () => {
    if (!tieneRespuesta()) {
        return;
    }

    if (preguntaActual < preguntas.length - 1) {
        preguntaActual++;

        mostrarPregunta();

        document.getElementById("test-vocacional")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    }
});


botonAnterior.addEventListener("click", () => {
    if (preguntaActual > 0) {
        preguntaActual--;

        mostrarPregunta();

        document.getElementById("test-vocacional")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    }
});


function calcularResultados() {
    let total = 0;

    const puntajes = {
        organizacion: {
            puntos: 0,
            cantidad: 0
        },

        analisis: {
            puntos: 0,
            cantidad: 0
        },

        tecnologia: {
            puntos: 0,
            cantidad: 0
        },

        emprendimiento: {
            puntos: 0,
            cantidad: 0
        }
    };

    preguntas.forEach((pregunta, indice) => {
        const valor = respuestas[indice];

        total += valor;

        puntajes[pregunta.area].puntos += valor;
        puntajes[pregunta.area].cantidad++;
    });


    const areaPrincipal = Object.entries(puntajes)
        .map(([clave, datos]) => ({
            clave,
            promedio: datos.cantidad > 0
                ? datos.puntos / (datos.cantidad * 3)
                : 0
        }))
        .sort((a, b) => b.promedio - a.promedio)[0].clave;

    return {
        total,
        puntajes,
        areaPrincipal
    };
}


function obtenerPreguntasDestacadas() {
    return preguntas
        .map((pregunta, indice) => ({
            ...pregunta,
            puntuacion: respuestas[indice],
            indice
        }))
        .sort((a, b) =>
            b.puntuacion - a.puntuacion ||
            a.indice - b.indice
        )
        .slice(0, 6);
}


function mostrarTarjetasIntereses() {
    contenedorTarjetas.replaceChildren();

    const preguntasDestacadas = obtenerPreguntasDestacadas();

    preguntasDestacadas.forEach((pregunta, indice) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-interes";

        const cabecera = document.createElement("div");
        cabecera.className = "tarjeta-interes-cabecera";

        const icono = document.createElement("span");
        icono.className = "tarjeta-interes-icono";
        icono.textContent = pregunta.tarjeta.icono;
        icono.setAttribute("aria-hidden", "true");

        const posicion = document.createElement("span");
        posicion.className = "tarjeta-interes-posicion";
        posicion.textContent =
            `PUESTO ${String(indice + 1).padStart(2, "0")}`;

        const titulo = document.createElement("h4");
        titulo.textContent = pregunta.tarjeta.titulo;

        const concepto = document.createElement("p");
        concepto.textContent = pregunta.tarjeta.concepto;

        const puntuacion = document.createElement("span");
        puntuacion.className = "tarjeta-interes-puntos";
        puntuacion.textContent =
            `${pregunta.puntuacion} / 3 puntos`;

        cabecera.append(icono, posicion);

        tarjeta.append(
            cabecera,
            titulo,
            concepto,
            puntuacion
        );

        contenedorTarjetas.append(tarjeta);
    });
}


function obtenerRecomendaciones(nivel, area) {
    const recomendacionArea = {
        organizacion:
            "Practica organizar una lista de gastos o registros en una tabla clara.",

        analisis:
            "Compara dos presupuestos sencillos y explica cuál se ajusta mejor a una meta.",

        tecnologia:
            "Prueba una hoja de cálculo básica para ordenar datos y realizar sumas.",

        emprendimiento:
            "Piensa en una idea de proyecto y anota sus materiales, costos y pasos principales."
    };

    if (nivel === "alto") {
        return [
            "Explora el plan de estudios y las actividades que se realizan en Gestión Financiera.",
            recomendacionArea[area],
            "Conversa con docentes u orientadores y compara esta especialidad con otras opciones."
        ];
    }

    if (nivel === "medio") {
        return [
            "Explora actividades de contabilidad, presupuestos y herramientas informáticas para descubrir cuáles disfrutas más.",
            recomendacionArea[area],
            "Consulta el plan de estudios y compáralo con tus intereses en otras especialidades."
        ];
    }

    return [
        "Date tiempo para explorar: un resultado bajo no significa que no puedas aprender estas habilidades.",
        "Conoce otras especialidades e identifica las asignaturas y actividades que despiertan tu curiosidad.",
        recomendacionArea[area]
    ];
}


function mostrarResultado() {
    if (respuestas.some(respuesta => respuesta === null)) {
        mensajeValidacion.textContent =
            "Todavía falta responder alguna pregunta. Revisa tus respuestas antes de continuar.";

        mensajeValidacion.hidden = false;

        return;
    }

    const {
        total,
        puntajes,
        areaPrincipal
    } = calcularResultados();

    let nivel;
    let titulo;
    let descripcion;
    let etiqueta;
    let icono;

    if (total >= 21) {
        nivel = "alto";

        titulo = "Tus intereses muestran una afinidad marcada";

        etiqueta = "Interés alto en las actividades exploradas";

        icono = "🌟";

        descripcion =
            "Tus respuestas muestran interés por varias actividades relacionadas con la Gestión Financiera. Vale la pena conocer sus materias y comprobar cómo te sientes al practicarlas.";

    } else if (total >= 11) {
        nivel = "medio";

        titulo = "Estás desarrollando tus intereses";

        etiqueta = "Interés en desarrollo";

        icono = "🧭";

        descripcion =
            "Tus respuestas muestran interés por algunas de las actividades exploradas. Conocer las materias y realizar ejercicios prácticos puede ayudarte a decidir si esta área encaja contigo.";

    } else {
        nivel = "explorar";

        titulo = "Estás en una etapa de exploración";

        etiqueta = "Todavía estás descubriendo tus intereses";

        icono = "🌱";

        descripcion =
            "Tus respuestas indican que quizá quieras explorar más esta área y otras alternativas. Eso es normal: los intereses también se desarrollan con nuevas experiencias y aprendizajes.";
    }

    const perfil = areas[areaPrincipal];

    document.getElementById("resultado-icono").textContent = icono;

    document.getElementById("titulo-resultado").textContent = titulo;

    document.getElementById("resultado-descripcion").textContent =
        descripcion;

    document.getElementById("puntuacion-total").textContent =
        String(total);

    document.getElementById("puntuacion-etiqueta").textContent =
        etiqueta;

    document.getElementById("perfil-icono").textContent =
        perfil.icono;

    document.getElementById("perfil-titulo").textContent =
        perfil.titulo;

    document.getElementById("perfil-descripcion").textContent =
        perfil.descripcion;

    mostrarTarjetasIntereses();


    const lista = document.getElementById("lista-recomendaciones");

    lista.replaceChildren();

    const recomendaciones = obtenerRecomendaciones(
    nivel,
    areaPrincipal
);

recomendaciones.forEach((texto) => {
    const elemento = document.createElement("li");

    elemento.textContent = texto;

    lista.append(elemento);
});


    zonaTest.hidden = true;

    seccionResultado.hidden = false;

    seccionResultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
    const preguntasDestacadas = obtenerPreguntasDestacadas();

const datosEnvio = {
    nombre: nombreEstudiante,

    email: correoEstudiante,

    specialty: "gestion-financiera",

    score: total,

    resultTitle: titulo,

    resultDescription: descripcion,

    summary:
        `Tu área principal es ${perfil.titulo}. ` +
        perfil.descripcion,

    highlights: preguntasDestacadas.map(pregunta => ({
        title: pregunta.tarjeta.titulo,
        description: pregunta.tarjeta.concepto,
        metric: `${pregunta.puntuacion} de 3 puntos`
    })),

    recommendations: recomendaciones
};

const contenedorCorreo = document.getElementById(
    "verificacion-correo"
);

const estadoEnvio = document.getElementById(
    "estado-envio-correo"
);

if (
    contenedorCorreo &&
    contenedorCorreo.dataset.sitekey &&
    typeof window.enviarResultadoPorCorreo === "function"
) {
    window.enviarResultadoPorCorreo(datosEnvio);

} else if (estadoEnvio) {
    estadoEnvio.textContent =
        "El envío por correo estará disponible cuando se complete la configuración del servicio.";
}
}


botonResultado.addEventListener("click", () => {
    if (!tieneRespuesta()) {
        return;
    }

    mostrarResultado();
});


botonRepetir.addEventListener("click", () => {

    respuestas = Array(preguntas.length).fill(null);

    preguntaActual = 0;

    seccionResultado.hidden = true;
    zonaTest.hidden = false;

    datosCorreoTest.hidden = true;
    progresoContenedor.hidden = false;
    formulario.hidden = false;

    mostrarPregunta();

    zonaTest.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


const anioPie = document.getElementById("anio-pie");

if (anioPie) {
    anioPie.textContent = String(new Date().getFullYear());
}


mostrarPregunta();
