const http = require('http')
const fs = require('fs');
const queryString = require('querystring')

http.createServer((req,res)=>{

    fs.readFile('html/web.html','utf-8',(error,data)=>{
        if(error){
            res.writeHead(500,{"content-type":'text/plain'})
            res.end('Internal Server Error')
            return;
        }
        res.writeHead(200, {'content-type': 'text/html'})
        if(req.url=='/'){
            res.write(data)
            res.end()
        }else if(req?.url == '/submit'){
            let databody = [];
            req.on("data",(chunk)=>{
                databody.push(chunk);
            })
            req.on("end", () => {
                let rowData = Buffer.concat(databody).toString()
                let readableData = queryString.parse(rowData)
                let showVal = `Your Name is : ${readableData?.name} and Your age is : ${readableData?.email}`
                res.write(showVal)
                // fs.writeFileSync('text/' + readableData?.name + '.txt',showVal)
                fs.writeFile('text/' + readableData?.name + '.txt',showVal, 'utf-8', (err)=>{
                    if(err){
                        res.end("Internal Server Error.")
                        return false;
                    }
                })
                res.end()
            })
        }
    })
}).listen(3000)














// http.createServer((req,res)=>{
//     res.writeHead(200, {"content-type": "text/html" })
//     console.log(req.url)
//     if(req.url=='/'){

//         res.write(`
//             <form action="/submit" method="post">
//                 <input type="text" placeholder="Enter name" name="name">
//                 <input type="text" placeholder="Enter email" name="email">
//                 <button type="submit">Submit</button>
//             </form>
//             `)
//     }else if(req?.url == '/submit'){
//         res.write('<h1>You are logged in</h1>   ')
//     }
//         res.end()
// }).listen(3000)