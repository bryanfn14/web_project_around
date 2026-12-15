# Around US

---

## Descripción del Proyecto

Around US es una aplicación web interactiva en la que los usuarios pueden editar su perfil y compartir lugares mediante tarjetas con título e imagen.

El proyecto evolucionó a partir de una estructura base en HTML y CSS. Su lógica fue refactorizada a **TypeScript**, utilizando una arquitectura modular basada en clases y programación orientada a objetos para facilitar el mantenimiento, la organización y la reutilización del código.

---

## Tecnologías Utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Javascript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)

---

## Funcionalidades Principales

- **Edición del perfil:** Permite modificar el nombre y la descripción del usuario desde una ventana emergente.
- **Creación de tarjetas:** Permite agregar nuevos lugares proporcionando un título y el enlace a una imagen.
- **Galería de tarjetas:** Renderiza una colección inicial de seis lugares al cargar la aplicación.
- **Me gusta:** Permite activar y desactivar el estado de “Me gusta” de cada tarjeta.
- **Eliminación de tarjetas:** Permite borrar cualquier tarjeta de la interfaz.
- **Vista ampliada:** Abre las imágenes en una ventana emergente.
- **Validación de formularios:** Comprueba los datos ingresados en tiempo real y habilita o deshabilita el botón de envío según su validez.
- **Cierre de ventanas emergentes:** Las ventanas pueden cerrarse con el botón de cerrar, haciendo clic fuera de su contenido o pulsando `Esc`.
- **Manipulación dinámica del DOM:** Crea, modifica y elimina elementos visuales según las acciones del usuario.
- **Manejo de eventos:** Responde a eventos como `click`, `submit`, `input` y `keydown`.

---

## Arquitectura y Técnicas Utilizadas

- **Refactorización con TypeScript:** La interfaz fue desarrollada con tipado estático y módulos ES6.
- **Programación orientada a objetos:** La funcionalidad se organiza en clases con responsabilidades específicas.
- **Desacoplamiento:** Las clases reciben funciones y datos externos en lugar de crear instancias innecesarias entre sí.
- **Clase `Card`:** Crea cada tarjeta, configura su contenido y gestiona sus acciones de “Me gusta”, eliminación y apertura de imagen.
- **Clase `Section`:** Renderiza colecciones de elementos dentro de un contenedor del DOM.
- **Clase `FormValidator`:** Valida los campos de cada formulario y controla el estado del botón de envío.
- **Clase `Popup`:** Centraliza el comportamiento común de las ventanas emergentes y el cierre con `Esc`.
- **Clase `PopupWithForm`:** Gestiona formularios, recopila sus datos y ejecuta la acción configurada al enviarlos.
- **Clase `PopupWithImage`:** Muestra la imagen y el título dentro del cuadro emergente correspondiente.
- **Clase `UserInfo`:** Obtiene y actualiza la información visible del perfil.
- **Clase `App`:** Orquesta la inicialización de la aplicación y conecta las clases, los formularios y las solicitudes de la API.
- **CSS modular:** Los estilos están separados por bloques y organizados mediante componentes.

---

## Planes de Mejora y Futuras Actualizaciones

Para escalar este proyecto y mejorar su arquitectura, se tienen contempladas las siguientes mejoras:

- [x] **Refactorización modular:** Organizar el código usando clases de TypeScript y módulos ES6 (`import` / `export`).
- [x] **Validación de formularios:** Implementar validación reutilizable y control de los botones de envío.
- [x] **Integración con Servidor (Backend):** Conectar la aplicación con un servidor backend para guardar y mantener la persistencia de las tarjetas creadas, los "me gusta" y la información del perfil.
- [x] **Actualización de Avatar:** Agregar la funcionalidad para cambiar la foto de perfil del usuario.

---

## 👤 Autor

- **Bryan Fernández** - [bryanfn14](https://github.com/bryanfn14)
