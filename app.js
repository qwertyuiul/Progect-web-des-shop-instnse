// load express and handlbars
const express = require('express');
const exphbs = require('express-handlebars');

//http://localhost:3000


const fs = require('fs');

const app = express();

// setup handlbars
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'default',
    layoutsDir: 'views/layouts',
    partialsDir: 'views/partials',
    helpers: {
      formatPrice: function (price) {
        return Number(price).toFixed(2);
      }
    }
  })
);
// helpers are small functions you can call from a template
app.set('view engine', 'hbs');
app.set('views', 'views');

// serve static files from public folder
app.use(express.static('public'));

// helper to read products from json file
function loadProducts() {
  const data = fs.readFileSync('data/products.json', 'utf8');
  return JSON.parse(data);
}

// home 
app.get('/', (req, res) => {
  const products = loadProducts();
  const featured = products.slice(0, 3);
  const state = { home: true };
  const head = {
    title: 'Home - ATU bucetShop',
    description: 'Fresh coffee and snacks at studentfriendly prices at ATU bucetShop.'
  };
  res.render('index', { state, head, featured });
});

// shop / products page
app.get(['/shop', '/products'], (req, res) => {
  const products = loadProducts();
  const state = { shop: true };
  const head = {
    title: 'Products - ATU bucetShop',
    description: 'Browse all coffee and pastries and snacks available at ATU bucetShop.'
  };
  res.render('shop', { state, head, products });
});

// solo product page
app.get('/product/:id', (req, res) => {
  const products = loadProducts();
  const product = products.find((p) => p.id === req.params.id);

  if (!product) {
    return res.status(404).render('404', {
      state: {},
      head: {
        title: 'Not Found || ATU bucetShop',
        description: 'Product not found.'
      }
    });
  }

  const state = { shop: true };
  const head = {
    title: product.name + ' - ATU bucetShop',
    description: product.description
  };
  res.render('product', { state, head, product });
});

// about us 
app.get('/about', (req, res) => {
  const state = { about: true };
  const head = {
    title: 'About Us - ATU bucetShop',
    description: 'About ATU bucetShop student cafe and campus hours.'
  };
  res.render('about', { state, head });
});

// cart 
app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = {
    title: 'Shopping Cart - ATU bucetShop',
    description: 'View items in your ATU bucetShop cart.'
  };
  res.render('cart', { state, head });
});

// checkout 
app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = {
    title: 'Checkout - ATU bucetShop',
    description: 'Complete your student pickup order at ATU bucetShop.'
  };
  res.render('checkout', { state, head });
});

// contact 
app.get('/contact', (req, res) => {
  const state = { contact: true };
  const head = {
    title: 'Contact Us - ATU bucetShop',
    description: 'Send a mesage or feedback to ATU bucetShop.'
  };
  res.render('contact', { state, head });
});

// login 
app.get('/login', (req, res) => {
  const state = { login: true };
  const head = {
    title: 'Login - ATU bucetShop',
    description: 'Log in to your ATU bucetShop student account.'
  };
  res.render('login', { state, head });
});

// register page
app.get('/register', (req, res) => {
  const state = { register: true };
  const head = {
    title: 'Register - ATU bucetShop',
    description: 'Create an ATU bucetShop student account.'
  };
  res.render('register', { state, head });
});

// 404 p
app.use((req, res) => {
  res.status(404).render('404', {
    state: {},
    head: {
      title: 'Page Not Found -_- ATU bucetShop',
      description: 'Page not found.'
    }
  });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
