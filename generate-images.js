const fs = require('fs');
const path = require('path');

const base64Jpeg = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';

const products = [
  'espresso.jpg', 'cappuccino.jpg', 'latte-vainilla.jpg', 'americano.jpg',
  'mocha.jpg', 'cortado.jpg', 'flat-white.jpg', 'cafe-turco.jpg',
  'cold-brew.jpg', 'frappe-caramelo.jpg', 'iced-latte.jpg', 'matcha-frio.jpg',
  'limonada.jpg', 'smoothie.jpg', 'chai-helado.jpg', 'jamaica.jpg',
  'croissant.jpg', 'pain-chocolat.jpg', 'bagel.jpg', 'tostada-aguacate.jpg',
  'muffin.jpg', 'sandwich.jpg', 'empanada.jpg',
  'cheesecake.jpg', 'brownie.jpg', 'tiramisu.jpg', 'alfajor.jpg',
  'tarta-manzana.jpg', 'flan.jpg', 'cookie.jpg'
];

const gallery = [
  'local-1.jpg', 'local-2.jpg', 'local-3.jpg', 
  'local-4.jpg', 'local-5.jpg', 'local-6.jpg'
];

const createImages = (dir, files) => {
  const fullPath = path.join(__dirname, 'public', 'images', dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
  
  files.forEach(file => {
    const buffer = Buffer.from(base64Jpeg, 'base64');
    fs.writeFileSync(path.join(fullPath, file), buffer);
  });
};

createImages('products', products);
createImages('gallery', gallery);

console.log('Placeholder images generated successfully!');
