# Panel de Administración Foxy

Interfaz de panel administrativo desarrollada con Shadcn y Vite. Construida con enfoque en la accesibilidad y diseño responsivo.

![Vista previa](public/images/foxy_panel_preview.png)

Se tomó como base el panel creado por [@satnaing](https://github.com/satnaing) y se escaló para incluir funcionalidades propias de Foxy, adaptando y extendiendo la interfaz con componentes personalizados utilizando ShadcnUI. Esto permitió crear una base sólida y reutilizable para el desarrollo del panel administrativo.

> Este proyecto no fue concebido inicialmente como una plantilla base, pero gracias a su escalabilidad y estructura modular, podría convertirse en una en el futuro.

---

## Funcionalidades

- Modo claro/oscuro
- Diseño responsivo
- Accesible
- Componente de Sidebar integrado
- Comando de búsqueda global
- Más de 10 páginas
- Componentes personalizados adicionales

---

## Stack Tecnológico

**UI:** [ShadcnUI](https://ui.shadcn.com) (TailwindCSS + RadixUI)  
**Build Tool:** [Vite](https://vitejs.dev/)  
**Enrutamiento:** [TanStack Router](https://tanstack.com/router/latest)  
**Tipado:** [TypeScript](https://www.typescriptlang.org/)  
**Linting y Formateo:** [Eslint](https://eslint.org/) & [Prettier](https://prettier.io/)  
**Iconos:** [Tabler Icons](https://tabler.io/icons)

---

## Ejecutar Localmente

Clonar el proyecto:

```bash
git clone git@github.com:jluisdeveloper/Panel-ShadCN-Template.git
```

Ingresar al directorio del proyecto:

```bash
cd foxy_panel_front
```

Instalar dependencias:

```bash
yarn install
```

Iniciar el servidor:

```bash
yarn dev
```

---

# Pasar a Producción

Guía para desplegar el build del proyecto al servidor VPS.

---

## 1. Generar el build

```bash
yarn build
```

---

## 2. Comprimir el directorio de salida

```bash
zip -r dist.zip dist
```

---

## 3. Conectarse al VPS (AWS con archivo .pem)

```bash
ssh -i /home/anarchist/Documents/keys/qwerty_services_aws.pem ubuntu@3.95.42.203
```

---

## 4. Limpiar el contenido anterior en la carpeta de destino

```bash
rm -rf ./* ./.??*
```

> ⚠️ Asegúrate de estar en la carpeta correcta antes de ejecutar este comando.

---

## 5. Volver a local y copiar el archivo dist.zip al VPS (AWS con archivo .pem)

```bash
scp -i /home/anarchist/Documents/keys/qwerty_services_aws.pem dist.zip ubuntu@3.95.42.203:/home/ubuntu/foxy_panel/
```

---

## 6. Conectarse nuevamente al VPS (AWS con archivo .pem)

```bash
ssh -i /home/anarchist/Documents/keys/qwerty_services_aws.pem ubuntu@3.95.42.203
```

---

## 7. Descomprimir el archivo

```bash
unzip dist.zip
```

---

## 8. Ingresar a la carpeta descomprimida

```bash
cd dist
```

---

## 9. Mover el contenido al directorio superior

```bash
mv * ../
```

---

## 10. Eliminar la carpeta dist

```bash
cd ..
rm -r dist
```

---

## 11. Eliminar el archivo zip

```bash
rm dist.zip
```

---

✅ ¡Listo! La nueva versión está desplegada en producción.

---

## Autor

Creado con 🤍 por [@satnaing](https://github.com/satnaing), [@qwerty](https://github.com/QWERTY-SERVICES) Y [@AnarchistCoder](https://github.com/jluisdeveloper)

---

## Licencia

Licenciado bajo la [Licencia MIT](https://choosealicense.com/licenses/mit/)