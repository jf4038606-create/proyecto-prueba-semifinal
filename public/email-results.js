
(() => {
    const ENDPOINT = "/.netlify/functions/send-results";

    let identificadorWidget = null;

    function mostrarEstado(elemento, mensaje, estado) {
        elemento.textContent = mensaje;
        elemento.dataset.estado = estado;
    }

    function enviarResultadoPorCorreo(datos) {
        const contenedor = document.getElementById("verificacion-correo");
        const estado = document.getElementById("estado-envio-correo");

        if (!contenedor || !estado) {
            console.error("No se encontraron los elementos de envío.");
            return Promise.resolve({ ok: false });
        }

        if (!window.turnstile) {
            mostrarEstado(
                estado,
                "No se pudo cargar la verificación de seguridad. Comprueba tu conexión.",
                "error"
            );

            return Promise.resolve({ ok: false });
        }

        const clavePublica = contenedor.dataset.sitekey;

        if (!clavePublica) {
            mostrarEstado(
                estado,
                "Falta configurar la verificación de seguridad.",
                "error"
            );

            return Promise.resolve({ ok: false });
        }

        if (identificadorWidget !== null) {
            window.turnstile.remove(identificadorWidget);
            identificadorWidget = null;
        }

        contenedor.replaceChildren();

        mostrarEstado(
            estado,
            "Completa la verificación para enviar tus resultados.",
            "pendiente"
        );

        return new Promise(resolve => {
            let solicitudFinalizada = false;

            function finalizar(resultado) {
                if (solicitudFinalizada) {
                    return;
                }

                solicitudFinalizada = true;
                resolve(resultado);
            }

            identificadorWidget = window.turnstile.render(
                contenedor,
                {
                    sitekey: clavePublica,
                    action: "send_results",
                    language: "es",

                    callback: async token => {
                        mostrarEstado(
                            estado,
                            "Enviando tus resultados al correo...",
                            "enviando"
                        );

                        try {
                            const respuesta = await fetch(ENDPOINT, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    ...datos,
                                    turnstileToken: token
                                })
                            });

                            const resultado = await respuesta.json();

                            if (!respuesta.ok) {
                                throw new Error(
                                    resultado.error ||
                                    "No se pudo completar el envío."
                                );
                            }

                            if (resultado.testMode) {
                               mostrarEstado(
                               estado,
                                   "Verificación completada. El correo no se envió porque estamos en pruebas.",
                                    "exito"
                                );

                                  finalizar({ ok: true, testMode: true });
                                    return;
                            }

                            mostrarEstado(
                                estado,
                                "¡Tu certificado de resultados fue enviado correctamente!",
                                "exito"
                            );

                            finalizar({ ok: true });

                        } catch (error) {
                            mostrarEstado(
                                estado,
                                error.message ||
                                "No se pudo enviar el certificado. Inténtalo nuevamente.",
                                "error"
                            );

                            finalizar({ ok: false });
                        }
                    },

                    "expired-callback": () => {
                        mostrarEstado(
                            estado,
                            "La verificación caducó. Inténtalo nuevamente.",
                            "error"
                        );

                        finalizar({ ok: false });
                    },

                    "error-callback": () => {
                        mostrarEstado(
                            estado,
                            "No se pudo completar la verificación. Comprueba tu conexión.",
                            "error"
                        );

                        finalizar({ ok: false });
                    }
                }
            );
        });
    }

    window.enviarResultadoPorCorreo = enviarResultadoPorCorreo;
})();
