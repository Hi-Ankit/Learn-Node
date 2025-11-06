const http = require('http')
http.createServer((req,res)=>{
    res.write('<h1>Hello world!</h1>');
    res.end('hello')
}).listen(4200);