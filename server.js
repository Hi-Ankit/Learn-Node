const http = require('http')

const server = http.createServer((req,res)=>{
    // res.write('<h1>Hello world!</h1>');
    // res.end('hello')
    let age = 22
    let script = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Hello there my name is Ankit</h1>
        <h2>This was just for testing</h2>
        <h3>I am `+age+` years old.</h3>
    </body>
    </html>`
    res.end(script);
    // It was really fun with this api
})

server.listen(4200);