const http = require("http")
let students =[
    {id: 1 , name: "Rahul" , course: "NODE"},
    {id: 2 , name: "Rohit" , course: "REACT"},
];
const app = http.createServer((req , res) => {
    if(req.url == "/allStudents" && req.method == "GET"){
        res.end(JSON.stringify(students));
    }else if(req.url == "/createStudents" && req.method == "POST"){
        const newStudent = {id: 3 , name: "Ayush", course: "Java"};
        students.push(newStudent);
        res.end("Students Added");
    }else if(req.url == "/updateStudentDetail" && req.method == "PATCH"){
        students[1].course = "MERN";
        res.end("Course Updated");
    }else if(req.url = "/updateStudent" && req.method == "PUT"){
        students[1] = {id: 2 , name: "Aman Kumar", course: "Backend"};
        res.end("Student Replaced");
    }else if(req.url == "/deleteStudent" && req.method == "DELETE"){
        res.end("Student Deleted");
    }else{
        res.end("Route Not Found");
    }
})

app.listen(5001 , () => {
    console.log("server start ho gya");
    
})