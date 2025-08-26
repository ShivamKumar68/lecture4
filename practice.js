const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);

  res.setHeader('Content-Type', 'text/html');

  if (req.url === '/home') {
    res.end('<h1>Welcome to Home</h1>');
    return;
  }

  if (req.url === '/men') {
    res.end('<h1>Welcome to Men\'s Section</h1>');
    return;
  }

  if (req.url === '/women') {
    res.end('<h1>Welcome to Women\'s Section</h1>');
    return;
  }
  if (req.url === '/kids') {
    res.end('<h1>Welcome to Kids\' Section</h1>');
    return;
  }

  if (req.url === '/cart') {
    res.end('<h1>Welcome to Cart\'s Section</h1>');
    return;
  }

  // Default route (e.g., homepage or unknown path)
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <title>Myntra</title>
    </head>
    <body>
    <h2>Welcome to Myntra</h2>
      <nav>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/men">Men</a></li>
          <li><a href="/women">Women</a></li>
          <li><a href="/kids">Kids</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>
      
    </body>
    </html>
  `);
});

server.listen(3001, () => {
  console.log(`Server running on http://localhost:3001`);
});
