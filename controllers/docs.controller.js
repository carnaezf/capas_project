export const getClaseDoc = (req, res) => {
  const autorizado = true; // luego lo reemplazaremos por middleware

  if (!autorizado) {
    return res.status(403).send('No autorizado');
  }

  res.sendFile('manual-clase.pdf', { root: 'docs' });
};