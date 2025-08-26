const shell = () => {
  return `
    <!doctype html>
    <html lang="en">
    <head>
      <title>App</title>

      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1.0">
      
      <style>
        *, *::after, *::before {
          box-sizing: border-box;
        }

        html, body {
          width: 100%;
          height: 100%;
          padding: 0;
          margin: 0;
        }

        body {
          color: #333;
          font-family: Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          margin: 0;
        }
      </style>
      <link rel="stylesheet" href="/css/app.css">
    </head>
    <body>
      <div id="appMount"></div>
      <script type="text/javascript" src="/js/vendor.js"></script>
      <script type="text/javascript" src="/js/app.js"></script>
      <script type="module">
        import "/js/sw/worker.mjs";
      </script>
    </body>
    </html>
  `;
};

module.exports = shell;
