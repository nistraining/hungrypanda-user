const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);

  if(req.url ==='/'){
    res.write('<h1>Welcome to the Home Page></h1>');
    return res.end();
  }else if(req.url === '/men'){
    res.write   ('<h1>Welcome to the Men\'s Section</h1>');
    return res.end();
  }else if(req.url === '/women'){
    res.write   ('<h1>Welcome to the Women\'s Section</h1>');
    return res.end();
  }
  else if(req.url === '/kids'){
    res.write   ('<h1>Welcome to the Kids\'s Section</h1>');
    return res.end();
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Practice Set</title>
        <style>
          nav a {
            margin-right: 15px;
            text-decoration: none;
            color: #0077cc;
            font-weight: bold;
          }
          nav a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <h1>Welcome to the Practice Set</h1>

        <nav>
          <a href="/">Home</a>
          <a href="/men">Men</a>
          <a href="/women">Women</a>
          <a href="/kids">Kids</a>
          <a href="/cart">Cart</a>
        </nav>

        <p>Use the following endpoints to test:</p>
        <ul>
          <li>POST /api/register - Register a new user</li>
          <li>GET /api/users - Get all users</li>
          <li>GET /api/users/:username - Get user by username</li>
          <li>GET /api/users/by-firstname/:firstname - Get user by first name</li>
          <li>GET /api/users/by-id/:id - Get user by ID</li>
        </ul>
      </body>
    </html>
  `);
  res.end();
});

server.listen(3003, () => {
  console.log('Practice set server is running on port 3003');
});