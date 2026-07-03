# Audio Files

Para que la experiencia tenga sonido, necesitas colocar dos archivos de audio en este directorio (`public/audio/`):

1. `ambient.mp3` - Música de fondo suave (ambient/chill). Se reproducirá en bucle con volumen bajo.
2. `hover.mp3` - Un sonido corto y sutil ("swoosh" o "click" futurista) para cuando el usuario pasa el mouse por encima de los botones de navegación.

Puedes conseguir efectos de sonido gratuitos en páginas como Pixabay, Freesound o ZapSplat.

El controlador de audio está configurado en `src/components/audio/AudioController.tsx` y buscará estos archivos en estas rutas exactas.
