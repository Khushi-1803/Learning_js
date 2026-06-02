const http = require('http') // a module have lots of functionality
const fs = require("fs") // works through files and os,handle file
const path = require('path') ///helps to grab what path we are serving, grab the extension,everything related to path

const port = 8000

const server = http.createServer((req,res) =>{ //server is created
      const filePath = path.join(__dirname,req.url === "/" ? "index.html" : req.url) //__dirname gives current directory

      const extName = String(path.extName(filePath)).toLowerCase()

      const mimeTypes = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "text/javascript"
      }
      const contentType = mimeTypes[extName] || 'application/octet-strem'

      fs.readFile(filePath, (err,content) =>{
            if(err){
                  if(err.code === "ENDENT"){
                        res.writeHead(404,{'content-Type':'text/html'})
                              res.end("404: file not found")
                              
                        
                  }
            }else{
                  res.writeHead(200,{'content-Type': contentType})
                  res.end(content,'utf-8')
            }
      })
})

server.listen(port,() =>{ //server is just listning,it is nothing doing
      console.log(`server is listning on port ${port}`)
      
});







