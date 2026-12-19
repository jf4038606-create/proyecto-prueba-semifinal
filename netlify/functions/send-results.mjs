
const PRUEBAS = {
    "desarrollo-software": {
        nombre: "Desarrollo de Software",
        puntuacionMaxima: 100,
        cantidadIntereses: 8
    },
    "ciencias": {
        nombre: "Ciencias",
        puntuacionMaxima: 100,
        cantidadIntereses: 5
    },
    "gestion-financiera": {
        nombre: "Gestión Financiera y Contable",
        puntuacionMaxima: 30,
        cantidadIntereses: 6
    }
};

function responder(datos, estado = 200) {
    return new Response(JSON.stringify(datos), {
        status: estado,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store"
        }
    });
}

function limpiarTexto(valor, maximo) {
    if (typeof valor !== "string") {
        return "";
    }

    return valor.trim().slice(0, maximo);
}

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caracter];
    });
}

async function verificarTurnstile(token, clave, dominio) {
    const respuesta = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                secret: clave,
                response: token
            })
        }
    );

    if (!respuesta.ok) {
        return false;
    }

    const resultado = await respuesta.json();

    if (resultado.success !== true) {
        return false;
    }

    const modoPrueba =
        process.env.TURNSTILE_TEST_MODE === "true";

    if (modoPrueba) {
        return true;
    }

    return (
        resultado.hostname === dominio &&
        resultado.action === "send_results"
    );
}

function crearCorreo(datos, prueba) {
        const temas = {
        "Desarrollo de Software": {
            principal: "#245B9E",
            oscuro: "#173B68",
            claro: "#EDF4FC",
            borde: "#A9C8EA",
            detalle: "#397AC2"
        },

        "Ciencias": {
            principal: "#287A55",
            oscuro: "#174B35",
            claro: "#EEF7F0",
            borde: "#B7D8C0",
            detalle: "#B28B43"
        },

        "Gestión Financiera y Contable": {
            principal: "#7152A0",
            oscuro: "#45316C",
            claro: "#F4F0FA",
            borde: "#D1C1E6",
            detalle: "#C09A4B"
        }
    };

    const tema = temas[prueba.nombre];
    const fecha = new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Guayaquil"
    }).format(new Date());

   
    const puntuacion = `${datos.score} / ${prueba.puntuacionMaxima}`;


    const html = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Certificado de resultados | DescubreDS</title>
        </head>
        <body style="
            margin:0;
            padding:25px 12px;
            background:#f4f7f5;
            font-family:Arial,sans-serif;
            color:#263d35;
            line-height:1.7;
        ">
            <main style="
                max-width:620px;
                margin:auto;
                padding:28px;
                background:#ffffff;
                border-radius:16px;
            ">
                <div style="
    text-align:center;
    padding:10px 10px 22px;
    border-bottom:2px solid ${tema.borde};
">

    <p style="
        margin:0;
        color:${tema.principal};
        font-size:12px;
        font-weight:bold;
        letter-spacing:1px;
    ">
        UNIDAD EDUCATIVA FISCAL DOLORES SUCRE
    </p>

    <h1 style="
        margin:12px 0 4px;
        color:${tema.oscuro};
        font-size:30px;
        letter-spacing:2px;
    ">
        DESCUBREDS
    </h1>

    <p style="
        margin:0;
        color:#697586;
        font-size:12px;
        font-weight:bold;
        letter-spacing:2px;
    ">
        TÚ ELIGES TU FUTURO
    </p>

    </div>

        <h2 style="
          margin:28px 0 5px;
          color:${tema.oscuro};
          text-align:center;
          font-size:25px;
          ">
           CERTIFICADO DE RESULTADOS
            </h2>

            <p style="
             margin:0;
             color:#758195;
             text-align:center;
             font-size:12px;
             letter-spacing:2px;
             ">
            ORIENTACIÓN ACADÉMICA
            </p>

            <div style="
    margin:28px 0 22px;
    padding:24px 15px;
    text-align:center;
    background:${tema.claro};
    border:1px solid ${tema.borde};
    border-radius:12px;
">

    <p style="
        margin:0 0 12px;
        color:#687586;
        font-size:12px;
        font-weight:bold;
        letter-spacing:1px;
    ">
        SE OTORGA EL PRESENTE CERTIFICADO A
    </p>

    <h2 style="
        margin:0 0 15px;
        color:${tema.oscuro};
        font-size:25px;
    ">
        ${escaparHTML(datos.nombre)}
    </h2>

    <p style="
        margin:0 0 8px;
        color:#687586;
        font-size:13px;
    ">
        Por completar el test de orientación académica de:
    </p>

    <h3 style="
        margin:0;
        color:${tema.principal};
        font-size:19px;
    ">
        ${escaparHTML(prueba.nombre)}
    </h3>

    </div>

                <div style="
    margin:25px 0;
    padding:25px 18px;
    background:${tema.claro};
    border:1px solid ${tema.borde};
    border-radius:14px;
    text-align:center;
">

    <p style="
        margin:0 0 10px;
        color:${tema.oscuro};
        font-size:12px;
        font-weight:bold;
        letter-spacing:1px;
    ">
        RESULTADO OBTENIDO
    </p>

    <p style="
        margin:8px 0;
        color:${tema.principal};
        font-size:36px;
        font-weight:bold;
    ">
        ${escaparHTML(puntuacion)}
    </p>

    <p style="
        margin:8px 0 0;
        color:${tema.oscuro};
        font-size:15px;
        font-weight:bold;
    ">
        ${escaparHTML(datos.resultTitle)}
    </p>

</div>

                <p style="
    margin:20px 0;
    padding-top:15px;
    border-top:1px solid ${tema.borde};
    color:#687586;
    font-size:12px;
    text-align:center;
">
    Fecha de emisión:
    <strong>${escaparHTML(fecha)}</strong>
</p>

                <div style="
    margin-top:28px;
    padding:18px;
    background:${tema.claro};
    border:1px solid ${tema.borde};
    border-radius:10px;
    text-align:center;
">

    <p style="
        margin:0 0 8px;
        color:${tema.oscuro};
        font-size:13px;
        font-weight:bold;
    ">
        IMPORTANTE
    </p>

    <p style="
        margin:0;
        color:#536173;
        font-size:12px;
        line-height:1.7;
    ">
        Este certificado presenta los resultados de una
        evaluación de orientación académica. Su contenido
        es exclusivamente orientativo y no constituye una
        certificación oficial de aptitudes ni determina
        la especialidad que debe elegir el estudiante.
    </p>

</div>

               <p style="font-size:12px;color:${tema.principal};">
    Proyecto de orientación académica · DescubreDS
               </p>
            </main>
        </body>
        </html>
    `;

    const texto = `
DESCUBREDS
TÚ ELIGES TU FUTURO

CERTIFICADO DE RESULTADOS
ORIENTACIÓN ACADÉMICA

Se otorga el presente certificado a:

${datos.nombre}

Especialidad:
${prueba.nombre}

RESULTADO OBTENIDO:
${puntuacion}

${datos.resultTitle}

Fecha de emisión:
${fecha}

Este resultado es orientativo y no constituye
una certificación oficial de aptitudes.

Unidad Educativa Fiscal Dolores Sucre
Proyecto DescubreDS
`.trim();

    return { html, texto };
}

export default async (request) => {
    if (request.method !== "POST") {
        return responder(
            { error: "Método no permitido." },
            405
        );
    }

    const urlAppsScript = process.env.GAS_WEB_APP_URL;
    const secretoAppsScript = process.env.DESCUBREDS_SECRET;
    const claveTurnstile = process.env.TURNSTILE_SECRET_KEY;
    const origenPermitido = process.env.SITE_ORIGIN;

    const modoPrueba = process.env.TURNSTILE_TEST_MODE === "true";

if (
    !claveTurnstile ||
    !origenPermitido ||
    !urlAppsScript ||
    !secretoAppsScript
) {
    return responder(
        { error: "El servicio de envío todavía no está configurado." },
        503
    );
}

    let dominioPermitido;

    try {
        dominioPermitido = new URL(origenPermitido);
    } catch {
        return responder(
            { error: "La configuración del sitio no es válida." },
            500
        );
    }

    if (
        request.headers.get("origin") !== dominioPermitido.origin
    ) {
        return responder(
            { error: "Solicitud no autorizada." },
            403
        );
    }

    const tipoContenido = request.headers.get("content-type") || "";

    if (!tipoContenido.includes("application/json")) {
        return responder(
            { error: "Se requiere una solicitud JSON." },
            415
        );
    }

    let contenido;

    try {
        const textoRecibido = await request.text();

        if (new TextEncoder().encode(textoRecibido).length > 20000) {
            return responder(
                { error: "La solicitud es demasiado grande." },
                413
            );
        }

        contenido = JSON.parse(textoRecibido);
    } catch {
        return responder(
            { error: "No se pudo interpretar la solicitud." },
            400
        );
    }

    const email = limpiarTexto(contenido.email, 254);
    const nombre = limpiarTexto(contenido.nombre, 100);

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!nombre) {
    return responder(
        { error: "Debes escribir tu nombre completo." },
        400
    );
    }

    if (!formatoCorreo.test(email)) {
        return responder(
            { error: "La dirección de correo no es válida." },
            400
        );
    }

    const tipoTest = limpiarTexto(contenido.specialty, 40);
    const prueba = PRUEBAS[tipoTest];

    if (!prueba) {
        return responder(
            { error: "El test indicado no es válido." },
            400
        );
    }

    const score = contenido.score;

    if (
        !Number.isInteger(score) ||
        score < 0 ||
        score > prueba.puntuacionMaxima
    ) {
        return responder(
            { error: "La puntuación recibida no es válida." },
            400
        );
    }

    const resultTitle = limpiarTexto(contenido.resultTitle, 160);
    const resultDescription = limpiarTexto(
        contenido.resultDescription,
        1000
    );
    const summary = limpiarTexto(contenido.summary, 700);

    if (!resultTitle || !resultDescription) {
        return responder(
            { error: "Faltan datos del resultado." },
            400
        );
    }

    if (
        !Array.isArray(contenido.highlights) ||
        contenido.highlights.length !== prueba.cantidadIntereses
    ) {
        return responder(
            { error: "Los intereses recibidos no son válidos." },
            400
        );
    }

    const highlights = contenido.highlights.map(interes => ({
        title: limpiarTexto(interes?.title, 120),
        description: limpiarTexto(interes?.description, 400),
        metric: limpiarTexto(interes?.metric, 50)
    }));

    if (highlights.some(interes =>
        !interes.title || !interes.description
    )) {
        return responder(
            { error: "Hay información incompleta en los intereses." },
            400
        );
    }

    if (
        !Array.isArray(contenido.recommendations) ||
        contenido.recommendations.length > 5
    ) {
        return responder(
            { error: "Las recomendaciones no son válidas." },
            400
        );
    }

    const recommendations = contenido.recommendations
        .map(texto => limpiarTexto(texto, 350))
        .filter(Boolean);

    const tokenTurnstile = limpiarTexto(
        contenido.turnstileToken,
        2048
    );

    if (!tokenTurnstile) {
        return responder(
            { error: "Completa la verificación de seguridad." },
            400
        );
    }

    try {
        const verificacionCorrecta = await verificarTurnstile(
            tokenTurnstile,
            claveTurnstile,
            dominioPermitido.hostname
        );

        if (!verificacionCorrecta) {
            return responder(
                { error: "La verificación de seguridad no fue válida." },
                403
            );
        }

        if (modoPrueba) {
    return responder(
        {
            ok: true,
            testMode: true,
            message: "Verificación correcta. El envío real está desactivado durante las pruebas."
        }
    );
      }

        const datosCorreo = {
            nombre,
            email,
            score,
            resultTitle,
            resultDescription,
            summary,
            highlights,
            recommendations
        };

        const correo = crearCorreo(datosCorreo, prueba);

        const respuestaGoogle = await fetch(urlAppsScript, {
    method: "POST",
    redirect: "follow",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        secret: secretoAppsScript,
        email,
        subject: `Certificado de resultados de ${prueba.nombre} | DescubreDS`,
        html: correo.html,
        text: correo.texto
    })
});

const resultadoGoogle = await respuestaGoogle.json();

if (!respuestaGoogle.ok || resultadoGoogle.ok !== true) {
    console.error(
        "Google Apps Script no pudo completar el envío.",
        respuestaGoogle.status
    );

    return responder(
        {
            error: resultadoGoogle.error ||
                "No se pudo enviar el correo."
        },
        502
    );
}

return responder({
    ok: true,
    message: "El certificado de resultados se envió correctamente."
});

    } catch (error) {
        console.error(
            "Error interno durante el envío de resultados.",
            error
        );

        return responder(
            { error: "Ocurrió un problema al procesar el envío." },
            500
        );
    }
};
