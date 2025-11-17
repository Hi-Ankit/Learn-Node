const http = require('http')
const users = [
    {
        name:'Ankit',
        age:22,
        blood_group:'b+',
        class:12
    },
    {
        name:'Aayush',
        age:20,
        blood_group:'b+',
        class:12
    },
    {
        name:'Angel',
        age:16,
        blood_group:'b+',
        class:10
    }
];
let server = http.createServer((req,res) =>{
    res.setHeader("Content-Type","Application/json")
    res.write(JSON.stringify(users));
    res.end()
})

server.listen(4200)