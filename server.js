const http = require('http')

const server = http.createServer((req,res)=>{
    res.write('<h1>Hello world!</h1>');
    res.end('hello')
})

server.listen(4200);