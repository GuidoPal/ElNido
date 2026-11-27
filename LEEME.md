# Nido: puesta en marcha (gratis, unos 15 minutos)

Nido es una app instalable (PWA): se agrega a la pantalla de inicio de Android y iPhone, con ícono propio y pantalla completa. Los datos se sincronizan entre ustedes dos con Firebase, en su plan gratuito (Spark, sin tarjeta).

## 1. Crear el proyecto en Firebase
1. Entrá a https://console.firebase.google.com con tu cuenta de Google y tocá "Agregar proyecto" (nombre: Nido). Podés desactivar Google Analytics.
2. Menú Compilación > Authentication > Comenzar > Email/contraseña > Habilitar.
3. En Authentication > Usuarios > "Agregar usuario": creá dos usuarios, uno para Guido y otro para Lu (email y contraseña). Ese email y contraseña son los que van a usar para entrar a la app.
4. Menú Compilación > Firestore Database > Crear base de datos > elegí "modo producción" y una región cercana (por ejemplo southamerica-east1, São Paulo).
5. En Firestore > pestaña Reglas: pegá el contenido de `firestore.rules`, cambiando los dos emails por los de los usuarios creados en el paso 3, y tocá Publicar. Con esto, solo ustedes dos pueden leer y escribir.
6. Engranaje de Configuración del proyecto > "Tus apps" > ícono web `</>` > registrá la app (sin Hosting) y copiá los valores `apiKey`, `authDomain`, `projectId` y `appId`.
7. Abrí `firebase-config.js` y reemplazá cada PEGAR_AQUI por esos valores.

## 2. Publicar los archivos (gratis)
Elegí una de estas opciones y subí todos los archivos de esta carpeta (ya con el paso 1.7 hecho):
- Netlify Drop (la más fácil): entrá a https://app.netlify.com/drop, arrastrá la carpeta y listo. Creá una cuenta gratuita para que el sitio no expire.
- GitHub Pages: creá un repositorio público, subí los archivos y en Settings > Pages elegí la rama main. La dirección queda como https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/.

Si al iniciar sesión Firebase rechaza el dominio, agregalo en Authentication > Configuración > Dominios autorizados.

## 3. Instalarla en cada celular
- Android (Chrome): abrí la dirección, menú de tres puntos > "Instalar app" o "Agregar a la pantalla principal".
- iPhone (Safari): abrí la dirección, botón Compartir > "Agregar a inicio".

La primera vez, cada uno entra con su email y contraseña y elige si es Guido o Lu. Funciona sin conexión con los datos ya cargados y sincroniza al volver internet.

## Límites del plan gratuito
Firebase Spark permite unas 50.000 lecturas y 20.000 escrituras por día, de sobra para dos personas.
