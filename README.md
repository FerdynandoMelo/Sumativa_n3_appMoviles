Este es un archivo `README.md` profesional, estructurado para impresionar a tus profesores en Duoc UC y para que cualquier desarrollador (o tú mismo en el futuro) entienda el proyecto a la primera.

Copia y pega este contenido en un archivo nuevo llamado `README.md` en la raíz de tu proyecto:

```markdown
# ComoEnCasa 2.0 🏠🍴

**ComoEnCasa 2.0** es una aplicación móvil híbrida desarrollada con **Ionic** y **Angular**. El objetivo de la plataforma es conectar a los usuarios con la calidez de la comida casera, permitiendo una gestión de pedidos eficiente, personalización de perfil y una experiencia de usuario fluida y segura.

## 🚀 Características Principales

- **Autenticación Segura:** Sistema de acceso para usuarios con validación de credenciales.
- **Gestión de Menú:** Visualización de sugerencias del chef y productos destacados.
- **Carrito de Compras:** Flujo intuitivo para agregar productos y revisar pedidos activos.
- **Perfil Personalizado:** 
  - Cambio de foto de perfil utilizando la cámara del dispositivo (**Capacitor Camera**).
  - Gestión de datos personales y seguridad.
  - Cierre de sesión seguro con limpieza de estados.
- **Navegación Optimizada:** Estructura basada en Tabs (Pestañas) para un acceso rápido a todas las secciones.

## 🛠️ Stack Tecnológico

- **Framework:** [Ionic Framework v7+](https://ionicframework.com/)
- **Lógica de Negocio:** [Angular v17+](https://angular.io/)
- **Puente Nativo:** [Capacitor](https://capacitorjs.com/)
- **Testing:** [Cypress](https://www.cypress.io/) (Pruebas End-to-End)
- **Lenguaje:** TypeScript
- **Estilos:** SASS / CSS3

## 🧪 Calidad de Software (Testing)

El proyecto cuenta con una suite de **7 pruebas automatizadas** con Cypress que cubren los flujos críticos:

1. **Carga Inicial:** Verificación del renderizado del Login.
2. **Validación de Formularios:** Control de campos vacíos.
3. **Seguridad:** Intento de login con credenciales incorrectas.
4. **Flujo de Acceso:** Login exitoso y carga de la estructura de Tabs.
5. **Interacción:** Adición de productos al carrito desde el menú.
6. **Navegación:** Revisión del historial de pedidos y servicios.
7. **Cierre de Sesión:** Validación del Logout mediante disparos de eventos nativos.

Para ejecutar las pruebas:
```bash
npx cypress open

```

## 📦 Instalación y Uso

1. **Clonar el repositorio:**
```bash
git clone [https://github.com/FerdynandoMelo/Sumativa_n3_appMoviles.git](https://github.com/FerdynandoMelo/Sumativa_n3_appMoviles.git)
cd Sumativa_n3_appMoviles

```


2. **Instalar dependencias:**
```bash
npm install

```


3. **Ejecutar en el navegador:**
```bash
ionic serve

```



## 📱 Compilación y Firmado (Android)

Para generar el paquete de producción:

1. **Build de producción:** `ng build --configuration production`
2. **Sincronizar con Android:** `ionic cap sync android`
3. **Generar APK:** Usar `./gradlew.bat assembleRelease` en la carpeta `/android`.
4. **Firmado:**
```bash
jarsigner -keystore app-key.jks -sigalg SHA256withRSA -digestalg SHA-256 app-release-unsigned.apk app

```



---

**Desarrollado por:** [Ferdynando Melo](https://www.google.com/search?q=https://github.com/FerdynandoMelo)

**Institución:** Duoc UC

**Carrera:** Ingeniería en Informática / Analista Programador

```

### ¿Cómo subirlo a tu GitHub?
Una vez que crees el archivo, ejecuta estos comandos:

```bash
git add README.md
git commit -m "Docs: Agregar archivo README detallado"
git push origin main

```
