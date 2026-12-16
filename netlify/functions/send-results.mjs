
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
    const puntuacion = prueba.puntuacionMaxima === 100
        ? `${datos.score}%`
        : `${datos.score} de 30 puntos`;

    const interesesHTML = datos.highlights.map(interes => `
        <li style="margin-bottom:14px;">
            <strong>${escaparHTML(interes.title)}</strong>
            <p>${escaparHTML(interes.description)}</p>
            ${interes.metric
                ? `<small>${escaparHTML(interes.metric)}</small>`
                : ""}
        </li>
    `).join("");

    const recomendacionesHTML = datos.recommendations.map(texto => `
        <li style="margin-bottom:9px;">
            ${escaparHTML(texto)}
        </li>
    `).join("");

    const interesesTexto = datos.highlights.map(interes =>
        `${interes.title}: ${interes.description}` +
        (interes.metric ? ` (${interes.metric})` : "")
    ).join("\n\n");

    const recomendacionesTexto = datos.recommendations
        .map(texto => `- ${texto}`)
        .join("\n");

    const html = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Tus resultados de DescubreDS</title>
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
                <h1 style="color:#174d3e;">
                    DescubreDS
                </h1>

                <p>
                    ¡Gracias por completar tu test de orientación académica!
                </p>

                <h2 style="color:#174d3e;">
                    ${escaparHTML(prueba.nombre)}
                </h2>

                <p>
                    <strong>${escaparHTML(datos.resultTitle)}</strong>
                </p>

                <p>
                    ${escaparHTML(datos.resultDescription)}
                </p>

                <div style="
                    margin:22px 0;
                    padding:18px;
                    background:#f0faf4;
                    border-radius:12px;
                ">
                    <strong>Tu puntuación:</strong>
                    <p style="
                        margin:5px 0;
                        color:#19765a;
                        font-size:30px;
                        font-weight:bold;
                    ">
                        ${escaparHTML(puntuacion)}
                    </p>
                </div>

                ${datos.summary ? `
                    <h3>Resumen de tus intereses</h3>
                    <p>${escaparHTML(datos.summary)}</p>
                ` : ""}

                <h3>Resultados de tus intereses</h3>
                <ul style="padding-left:22px;">
                    ${interesesHTML}
                </ul>

                ${datos.recommendations.length ? `
                    <h3>¿Qué puedes explorar?</h3>
                    <ul style="padding-left:22px;">
                        ${recomendacionesHTML}
                    </ul>
                ` : ""}

                <p style="
                    margin-top:25px;
                    padding-top:18px;
                    border-top:1px solid #e1eae3;
                    color:#68786e;
                    font-size:12px;
                ">
                    Este resultado es orientativo. No determina tus
                    capacidades ni decide qué especialidad debes elegir.
                </p>

                <p style="color:#174d3e;font-weight:bold;">
                    Unidad Educativa Fiscal Dolores Sucre
                </p>
                <p style="font-size:12px;color:#68786e;">
                    Proyecto de orientación académica · DescubreDS
                </p>
            </main>
        </body>
        </html>
    `;

    const texto = `
DescubreDS - Resultados de orientación académica

Test: ${prueba.nombre}

${datos.resultTitle}

${datos.resultDescription}

Puntuación: ${puntuacion}

${datos.summary ? `Resumen:\n${datos.summary}\n\n` : ""}

Intereses:
${interesesTexto}

¿Qué puedes explorar?
${recomendacionesTexto}

Este resultado es orientativo y no determina tus capacidades
ni decide qué especialidad debes elegir.

Unidad Educativa Fiscal Dolores Sucre
Proyecto de orientación académica · DescubreDS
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

    const claveResend = process.env.RESEND_API_KEY;
    const remitente = process.env.RESULTS_FROM_EMAIL;
    const claveTurnstile = process.env.TURNSTILE_SECRET_KEY;
    const origenPermitido = process.env.SITE_ORIGIN;

    const modoPrueba = process.env.TURNSTILE_TEST_MODE === "true";

if (
    !claveTurnstile ||
    !origenPermitido ||
    (!modoPrueba && (!claveResend || !remitente))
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

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
            email,
            score,
            resultTitle,
            resultDescription,
            summary,
            highlights,
            recommendations
        };

        const correo = crearCorreo(datosCorreo, prueba);

        const respuestaEnvio = await fetch(
            "https://api.resend.com/emails",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${claveResend}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    from: remitente,
                    to: [email],
                    subject: `Tus resultados de ${prueba.nombre} | DescubreDS`,
                    html: correo.html,
                    text: correo.text
                })
            }
        );

        if (!respuestaEnvio.ok) {
            console.error(
                "El proveedor de correo rechazó una solicitud.",
                respuestaEnvio.status
            );

            return responder(
                { error: "No se pudo enviar el correo. Inténtalo nuevamente." },
                502
            );
        }

        return responder({
            ok: true,
            message: "Los resultados se enviaron correctamente."
        });

    } catch (error) {
        console.error(
            "Error interno durante el envío de resultados."
        );

        return responder(
            { error: "Ocurrió un problema al procesar el envío." },
            500
        );
    }
};