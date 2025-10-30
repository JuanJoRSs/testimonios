import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, IconButton } from '@mui/material';

// Importamos los iconos que pide el PDF
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'; // Corazón vacío
import FavoriteIcon from '@mui/icons-material/Favorite'; // Corazón relleno

// Recibimos 'datos' como una prop desde App.jsx
function Testimonio({ datos }) {
  
  // 1. Creamos un estado  para "recordar" si nos gusta o no
  const [leGusta, setLeGusta] = useState(false); // Por defecto, no nos gusta

  // 2. Creamos una función para cambiar el estado
  const handleLike = () => {
    // setLeGusta(!leGusta) significa "cambia el estado a lo contrario de lo que era"
    setLeGusta(!leGusta); 
  };
  

  return (
    // Usamos el componente Card de MUI
    <Card sx={{ maxWidth: 600 }}>
      <CardMedia
        component="img"
        height="300"
        image={datos.imagen} // Usamos la imagen de los props
        alt={datos.alt}      // Usamos el 'alt' descriptivo de los props
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {datos.nombre} en {datos.cargo}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          "{datos.texto}"
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        
        {/* 
            Añadimos el botón de icono */}
        <IconButton onClick={handleLike}>
          
          {/* 
              Este es el "if especial" (operador ternario) que explica el PDF */}
          {
            leGusta ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />
          }
          {/*
            Lo anterior se lee:
            ¿La variable 'leGusta' es 'true'?
            ( ? ) SI: Muestra el icono <FavoriteIcon> (relleno y rojo).
            ( : ) NO: Muestra el icono <FavoriteBorderIcon> (vacío).
          */}

        </IconButton>
      </CardActions>
    </Card>
  );
}

export default Testimonio;