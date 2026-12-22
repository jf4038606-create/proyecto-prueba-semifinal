
document.addEventListener("DOMContentLoaded", () => {

    const specialtyDialog = document.getElementById("specialty-dialog");
    const projectDialog = document.getElementById("project-dialog");

    const specialtyTitle = document.getElementById("specialty-dialog-title");
    const specialtyDescription = document.getElementById("specialty-dialog-description");

    const projectTitle = document.getElementById("project-dialog-title");
    const projectCategory = document.getElementById("project-dialog-category");
    const projectDescription = document.getElementById("project-detail-description");
    const projectResources = document.getElementById("project-detail-resources");
    const projectLink = document.getElementById("project-detail-link");

    const galleryMain = document.getElementById("project-gallery-main");
    const galleryThumbnails = document.getElementById("project-gallery-thumbnails");

    const galleryPrevious = document.querySelector("[data-gallery-previous]");
    const galleryNext = document.querySelector("[data-gallery-next]");

    const specialtyCards = document.querySelectorAll("[data-open-specialty]");
    const specialtyPanels = document.querySelectorAll("[data-specialty-panel]");

    const closeSpecialtyButton = document.querySelector("[data-close-specialty]");
    const closeProjectButton = document.querySelector("[data-close-project]");

    const specialties = {
        software: {
            title: "Desarrollo de Software",
            description: "Conoce los sitios web, proyectos tecnológicos y trabajos de programación realizados por los estudiantes."
        },

        gestion: {
            title: "Gestión Financiera y Contable",
            description: "Explora los trabajos relacionados con contabilidad, administración, finanzas y herramientas digitales."
        },

        ciencias: {
            title: "Ciencias",
            description: "Descubre los experimentos, investigaciones y proyectos científicos desarrollados por los estudiantes."
        }
    };

    const projects = {
        chocomania: {
            title: "ChocoManía",
            category: "Desarrollo web",
            description: "Proyecto escolar enfocado en el diseño y desarrollo de un sitio web para una tienda de chocolates.",
            resources: "Diseño y desarrollo de una página web.",
            link: "https://fanciful-malabi-f67e26.netlify.app/",
            media: [
                {
                    type: "image",
                    src: "inicio-chocomania.png",
                    alt: "Imagen de presentación de ChocoManía"
                },
                {
                    type: "image",
                    src: "nosotros-chocomania.png",
                    alt: "Imagen de presentación de ChocoManía"
                },
                {
                    type: "image",
                    src: "contactenos-chocomania.png",
                    alt: "Imagen de presentación de ChocoManía"
                },
                {
                    type: "image",
                    src: "galeria-chocomania.png",
                    alt: "Imagen de presentación de ChocoManía"
                },
                {
                    type: "image",
                    src: "tienda-chocomania.png",
                    alt: "Imagen de presentación de ChocoManía"
                }
            ]
        },

        softycakes: {
            title: "Softy Cakes",
            category: "Desarrollo web",
            description: "Proyecto escolar dedicado al diseño y desarrollo de un sitio web para una pastelería.",
            resources: "Diseño y desarrollo de una página web.",
            link: "https://softy-cakes.netlify.app/",
            media: [
                {
                    type: "image",
                    src: "inicio-softy-cakes.png",
                    alt: "Imagen de presentación de Softy-Cakes"
                },
                {
                    type: "image",
                    src: "nosotros-softy-cakes.png",
                    alt: "Imagen de presentación de Softy-Cakes"
                },
                {
                    type: "image",
                    src: "contactenos-softy-cakes.png",
                    alt: "Imagen de presentación de Softy-Cakes"
                },
                {
                    type: "image",
                    src: "galeria-softy-cakes.png",
                    alt: "Imagen de presentación de Softy-Cakes"
                },
                {
                    type: "image",
                    src: "tienda-softy-cakes.png",
                    alt: "Imagen de presentación de Softy-Cakes"
                }
            ]
        },

        "registro-contable": {
            title: "Registro contable en Excel",
            category: "Contabilidad",
            description: "Hoja de cálculo orientada al registro y organización de operaciones contables, con tablas y cálculos.",
            resources: "Trabajo académico elaborado en Excel.",
            link: "",
            download: "archivos/registro-contable.xlsx",
            media: [
                     {
                    type: "image",
                    src: "registro-contable.png",
                    alt: "Imagen de presentación de registro-contable.png"
                }
            ]
        },

    "presupuesto-financiero": {
            title: "Presupuesto y análisis financiero",
            category: "Análisis financiero",
            description: "Trabajo académico que presenta la organización de ingresos y gastos, elaboración de presupuestos y análisis mediante gráficos.",
            resources: "Trabajo académico elaborado en Excel.",
            link: "",
            download: "archivos/presupuesto-financiero.xlsx",
            media: [
                    {
                    type: "image",
                    src: "presupuesto-financiero.png",
                    alt: "Imagen de presentación de registro-contable.png"
                }
            ]
    },

    "experimentos-quimica": {
            title: "Experimentos de Química",
            category: "Ciencias",
            description: "Galería de experimentos realizados por estudiantes durante las actividades académicas de Química.",
            resources: "Registro fotográfico de experimentos escolares.",
            link: "",
            media: [
             {
            type: "image",
            src: "quimica-experimento-1.jpg",
            alt: "Primer experimento de Química"
             },
            {
            type: "image",
            src: "quimica-experimento-2.jpg",
            alt: "Segundo experimento de Química"
            },
            {
            type: "image",
            src: "quimica-experimento-3.jpg",
            alt: "Tercer experimento de Química"
            }
            ]
        }, 

    "investigacion-ciencias": {
            title: "Investigación de Ciencias",
            category: "Investigación científica",
            description: "Trabajo de investigación elaborado como actividad académica en la especialidad de Ciencias.",
            resources: "Documento académico en formato Word.",
            link: "",
            download: "Investigacion-Ciencias.docx",
            downloadLabel: "Descargar investigación en Word",
            downloadName: "Investigacion-Ciencias.docx",
            emptyMessage: "La investigación está disponible en formato Word. Puedes descargar el documento mediante el botón correspondiente.",
            media: [
                    {
                     type: "image",
                     src: "portada-investigacion.jpg",
                    alt: "Portada de la investigación científica"
            }

            ]
        }

    };

    let currentEmptyMessage = "";
    let currentMedia = [];
    let currentMediaIndex = 0;

    requestAnimationFrame(() => {
       document.body.classList.add("is-loaded");
    });

    function openSpecialty(specialtyKey) {

        const specialty = specialties[specialtyKey];

        if (!specialty) return;

        specialtyPanels.forEach(panel => {
            panel.hidden = panel.dataset.specialtyPanel !== specialtyKey;
        });

        specialtyTitle.textContent = specialty.title;
        specialtyDescription.textContent = specialty.description;

        specialtyDialog.showModal();

    }

    function closeSpecialty() {

        if (projectDialog.open) {
            projectDialog.close();
        }

        if (specialtyDialog.open) {
            specialtyDialog.close();
        }

    }

    function openProject(projectKey) {

        const project = projects[projectKey];

        if (!project) return;

        projectTitle.textContent = project.title;
        projectCategory.textContent = project.category;
        projectDescription.textContent = project.description;
        projectResources.textContent = project.resources;

        const hasDownload = Boolean(project.download);
const hasLink = Boolean(project.link);

projectLink.hidden = !hasDownload && !hasLink;

projectLink.removeAttribute("download");

if (hasDownload) {

    projectLink.href = project.download;
    projectLink.textContent = project.downloadLabel || "Descargar archivo";
    projectLink.setAttribute("download", project.downloadName || "");
    projectLink.removeAttribute("target");

} else if (hasLink) {

    projectLink.href = project.link;
    projectLink.textContent = "Visitar sitio web";
    projectLink.setAttribute("target", "_blank");

} else {

    projectLink.removeAttribute("href");

}
        currentMedia = project.media;
    currentMediaIndex = 0;
    currentEmptyMessage = project.emptyMessage ||
        "Las imágenes y videos de este proyecto se incorporarán próximamente.";

    renderGallery();

    projectDialog.showModal();

}

    function renderGallery() {

        galleryMain.replaceChildren();
        galleryThumbnails.replaceChildren();

        const hasMedia = currentMedia.length > 0;

        galleryPrevious.hidden = !hasMedia || currentMedia.length < 2;
        galleryNext.hidden = !hasMedia || currentMedia.length < 2;

        if (!hasMedia) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "project-gallery__empty";
            emptyMessage.textContent = currentEmptyMessage;

            galleryMain.appendChild(emptyMessage);

            return;
        }

        currentMedia.forEach((media, index) => {

            const thumbnail = document.createElement("button");

            thumbnail.type = "button";
            thumbnail.setAttribute("aria-label", `Ver recurso ${index + 1}`);

            if (index === currentMediaIndex) {
                thumbnail.setAttribute("aria-current", "true");
            }

            if (media.type === "image" || media.type === "video") {

                const preview = document.createElement("img");

                preview.src = media.thumbnail || media.src;
                preview.alt = media.alt || `Vista previa ${index + 1}`;

                thumbnail.appendChild(preview);

            } else {

                thumbnail.textContent = media.title || `Recurso ${index + 1}`;

            }

            thumbnail.addEventListener("click", () => {
                currentMediaIndex = index;
                renderGallery();
            });

            galleryThumbnails.appendChild(thumbnail);

        });

        const selectedMedia = currentMedia[currentMediaIndex];

        if (selectedMedia.type === "image") {

            const image = document.createElement("img");

            image.src = selectedMedia.src;
            image.alt = selectedMedia.alt || "Imagen del proyecto";

            galleryMain.appendChild(image);

        } else if (selectedMedia.type === "video") {

            const video = document.createElement("video");

            video.src = selectedMedia.src;
            video.controls = true;
            video.preload = "metadata";

            if (selectedMedia.thumbnail) {
                video.poster = selectedMedia.thumbnail;
            }

            galleryMain.appendChild(video);

        } else if (selectedMedia.type === "embed") {

            const frame = document.createElement("iframe");

            frame.src = selectedMedia.src;
            frame.title = selectedMedia.title || "Contenido del proyecto";
            frame.allowFullscreen = true;
            frame.loading = "lazy";

            galleryMain.appendChild(frame);

        }

    }

    function changeMedia(direction) {

        if (currentMedia.length < 2) return;

        currentMediaIndex += direction;

        if (currentMediaIndex < 0) {
            currentMediaIndex = currentMedia.length - 1;
        }

        if (currentMediaIndex >= currentMedia.length) {
            currentMediaIndex = 0;
        }

        renderGallery();

    }

    specialtyCards.forEach(card => {

        card.addEventListener("click", () => {
            openSpecialty(card.dataset.openSpecialty);
        });

    });

    closeSpecialtyButton.addEventListener("click", closeSpecialty);

    closeProjectButton.addEventListener("click", () => {
        projectDialog.close();
    });

    document.querySelectorAll("[data-open-project]").forEach(button => {

        button.addEventListener("click", () => {
            openProject(button.dataset.openProject);
        });

    });

    galleryPrevious.addEventListener("click", () => {
        changeMedia(-1);
    });

    galleryNext.addEventListener("click", () => {
        changeMedia(1);
    });

    specialtyDialog.addEventListener("click", event => {

        if (event.target === specialtyDialog) {
            closeSpecialty();
        }

    });

    projectDialog.addEventListener("click", event => {

        if (event.target === projectDialog) {
            projectDialog.close();
        }

    });

});
