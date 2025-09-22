document.addEventListener('DOMContentLoaded', () => {

    const noticias = {
        'conversatorio': {
            titulo: "Invitación Conversatorio Estudiantil",
            fecha: "Publicado el 15 de Septiembre, 2025",
            contenido: `
                <p>Estimada comunidad: Los invitamos al conversatorio estudiantil “Diálogos por el Futuro”, con respecto a educación, territorio y políticas públicas, el cual se llevará a cabo el día 15 de septiembre a las 11:00 en el centro cultural de Castro. Las inscripciones se deben realizar al correo: inscripciondialogoliceano@gmail.com Esperamos su interés y participación, saludos.</p>
            `
        },
        'dia-sordos': {
            titulo: "Conmemoración Día Nacional de las Personas Sordas",
            fecha: "Publicado el 31 de Agosto, 2025",
            contenido: `
                <p>Estimada comunidad: El día 31 de agosto se conmemora el día nacional de las personas sordas, les dejamos este vídeo que fue hecho con mucho cariño por funcionarios y alumnos, y les enviamos un abrazo fraterno a cada miembro de la comunidad sorda.</p>
            `
        },
        'electividad': {
            titulo: "Inicio Proceso Preselección Electividad 2026",
            fecha: "Publicado el 29 de Agosto, 2025",
            contenido: `
                <p>Estimados alumnos: Hoy viernes 29 de agosto se encuentra habilitada la plataforma para el proceso de preselección de electividad, para 2° y 3° años medios. Este proceso es desde hoy viernes 29 hasta el día lunes 1 de septiembre. Les recordamos que si bien este es un proceso inicial de preselección.</p>
            `
        },
        'informacion-apoderados': {
            titulo: "Información para Apoderados",
            fecha: "Publicado el 20 de Septiembre, 2025",
            contenido: `
                <p>Informamos que durante las jornadas de recuperación de clases (viernes en las tardes), no se realizará, atención de apoderados, debido a que en dichas jornadas no hay presencia de Asistentes de la Educación , por lo tanto es complicado cubrir esas funciones con los profesores que se encuentran en recuperación.</p>
            `
        }
    };

    const contenedorNoticia = document.getElementById('contenido-noticia');

    if (contenedorNoticia) {
        const params = new URLSearchParams(window.location.search);
        const noticiaId = params.get('id');
        const infoNoticia = noticias[noticiaId];

        if (infoNoticia) {
            document.title = infoNoticia.titulo;

            let imagenHTML = '';

            if (infoNoticia.imagen) {
                imagenHTML = `<img class="imagen-detalle" src="${infoNoticia.imagen}" alt="Imagen de la noticia">`;
            }

            contenedorNoticia.innerHTML = `
                <div class="tarjeta">
                    <div class="cuerpo-tarjeta">
                        <header class="header-tarjeta">
                            <h3>${infoNoticia.titulo}</h3>
                        </header>
                        ${imagenHTML}
                        <p class="fecha-noticia">${infoNoticia.fecha}</p>
                        ${infoNoticia.contenido}
                    </div>
                </div>
            `;
            
        } else {
            contenedorNoticia.innerHTML = '<h1>Error: Noticia no encontrada</h1>';
        }
    }

    const botonesNoticia = document.querySelectorAll('.boton-noticia');

    botonesNoticia.forEach(boton => {
        boton.addEventListener('click', (evento) => {
            evento.preventDefault();
            const id = boton.dataset.id;
            window.location.href = `htmls/sabermas.html?id=${id}`;
        });
    });
    
});