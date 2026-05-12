
# Proyecto - Sistema de Login con Logs

## Tecnologías
- HTML
- CSS
- JavaScript
- Python Flask

## Características
- Registro de usuarios
- Login funcional
- Validaciones:
  - Correo válido
  - Celular que inicie con 09 y tenga 10 dígitos
  - Contraseña con una mayúscula y un número
  - Confirmación de contraseña
- Mostrar/Ocultar contraseña
- Sistema de logs:
  - Registra registros
  - Registra intentos de login
  - Guarda fecha y hora
- Todo en memoria (sin base de datos)

## Instalación

### 1. Instalar dependencias
Abrir terminal:

pip install flask flask-cors

### 2. Ejecutar backend
python app.py

### 3. Abrir frontend
Abrir index.html en el navegador.

## Archivo de logs
Los logs se guardan en:

logs.txt
