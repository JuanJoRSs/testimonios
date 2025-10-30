import React from 'react';
import { Container, Stack, Typography } from '@mui/material';
import Testimonio from './components/Testimonio.jsx'; // Importamos el componente hijo

// Importamos nuestras imágenes (pon las tuyas en 'src/assets/')
import imgPersona1 from './assets/persona1.jpg';
import imgPersona2 from './assets/persona2.jpg';
import imgPersona3 from './assets/persona3.jpg';

// Array con los datos de los testimonios
const testimonios = [
  {
    id: 1,
    nombre: 'Carla Marrero',
    cargo: 'Ingeniera en Softgen',
    imagen: imgPersona1,
    // (Para la memoria: alt descriptivo)
    alt: 'Foto de Manolo Lama, ingeniero de software',
    texto: 'React ha cambiado la forma en que construimos aplicaciones. Es increíblemente rápido y eficiente. Totalmente recomendado.'
  },
  {
    id: 2,
    nombre: 'Juan Pérez',
    cargo: 'Diseñador UX en Google',
    imagen: imgPersona2,
    alt: 'Foto de Juan Pérez, diseñador UX con sombrero',
    texto: 'La reutilización de componentes me ahorra horas de trabajo. Nunca volvería a usar jQuery después de probar React.'
  },
  {
    id: 3,
    nombre: 'David Martín',
    cargo: 'Desarrollador Full-Stack',
    imagen: imgPersona3,
    alt: 'Foto de David Martín, desarrollador full-stack',
    texto: 'Al principio la curva de aprendizaje es un poco dura, pero una vez que entiendes el estado y las props, todo encaja.'
  }
];

function App() {
  return (
    // Usamos un Stack para centrar y apilar todo
    <Container maxWidth="md" sx={{ my: 4 }}>
      <Stack spacing={4} alignItems="center">
        <Typography variant="h3" component="h1">
          Testimonios sobre React
        </Typography>

        {/* 
            Renderizamos todos los testimonios usando .map() */}
        {testimonios.map((item) => (
          <Testimonio
            key={item.id} // La 'key' es obligatoria para el .map()
            datos={item}   // Pasamos el objeto entero como prop
          />
        ))}

      </Stack>
    </Container>
  );
}

export default App;