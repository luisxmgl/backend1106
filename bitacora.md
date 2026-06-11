# Bitácora Sprint 1 - Proyecto Archivacloud

## 📌 Objetivo
Implementar subida de archivos con presigned URL en AWS S3.

## 🛠️ Actividades realizadas
- Creación del repositorio `archivacloud-p06` en GitHub.
- Configuración del bucket S3: `archivacloud-p06-2026` en región `us-east-1`.
- Creación de usuario IAM con  permisos de acceso al bucket.
- Desarrollo del backend en Node.js con Express:
  - Endpoint `POST /api/upload/presigned-url` funcionando.
- Prueba del endpoint con archivo `ejemplo.txt` → archivo subido correctamente al bucket.

## ✅ Evidencias
- Captura de la consola mostrando `API corriendo en http://localhost:4000`.
- Captura de Postman mostrando la URL generada.
- Captura del bucket S3 con el archivo subido.

## ✍️ Firma
Luis — Sprint 1 completado.
