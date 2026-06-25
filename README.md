# Toy Store Frontend

Aplicación para la administración del inventario de una tienda de juguetes.

---

# Requisitos

Antes de ejecutar el proyecto es necesario tener instalado:

- Node.js 20 o superior
- npm

---

# Instalación

Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al proyecto:

```bash
cd ToyStore.Frontend
```

Instalar las dependencias:

```bash
npm install
```

---

# Variables de entorno

Crear un archivo llamado:

```
.env
```

Con el siguiente contenido:

```env
VITE_API_URL=http://localhost:5039/api
VITE_API_URL_IMAGE=http://localhost:5039
```

> Cambiar la URL si la API se ejecuta en otro puerto.

---

# Ejecutar la aplicación

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

o el puerto asignado por Vite.


# Scripts disponibles

Ejecutar la aplicación:

```bash
npm run dev
```

Generar versión de producción:

```bash
npm run build
```

Vista previa de producción:

```bash
npm run preview
```

Ejecutar pruebas unitarias:

```bash
npm run test
```

---

# Comunicación con el Backend

La aplicación consume la Web API mediante Axios.

Los endpoints utilizados son:

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | /api/products | Obtener productos |
| GET |  /api/products/{id} | Obtener producto |
| POST |  /api/products | Crear producto |
| PUT |  /api/products/{id} | Actualizar producto |
| DELETE |  /api/products/{id} | Eliminar producto |

---