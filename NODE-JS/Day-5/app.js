const http = require("http")

const app = http.createServer((req,res) =>{
    if(req.url == "/student" && req.method =="GET"){
        res.end("All Student Details");
    }else if(req.url == "/student" && req.method == "POST"){
        res.end("Student Created Successfully");
    }else if(req.url == "/student" && req.method == "PUT"){
        res.end("Student Detail Updated");
    }else if(req.url == "/student" && req.method == "PATCH"){
        res.end("Student Name Updated");
    }else if(req.url == "/student" && req.method == "DELETE"){
        res.end("Student Deleted");
    }else{
        res.add("Testing server");
    }
})

app.listen(5001, () => {
    console.log("Mea server start ho gya")
});

