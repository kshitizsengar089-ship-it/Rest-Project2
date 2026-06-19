const express= require("express");
const app=express();
const path= require("path");
const port=8080;
const { v4 : uuidv4 } =  require("uuid");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));

let students=[
    {
        name: "Kshitiz" ,
        ID: uuidv4() ,
        TotalMarks:83

    },
    {
        name: "Khushi" ,
        ID: uuidv4() ,
        TotalMarks:90

    },
    {
        name: "Gauri" ,
        ID: uuidv4() ,
        TotalMarks:94

    }
];
app.get ("/students",(req,res)=>{
res.render("home.ejs",{students});
});

app.get("/students/new",(req,res)=>{
   res.render("new.ejs");
   
});
app.post("/students",(req,res)=>{
    let{name,TotalMarks}=req.body;
    let ID=uuidv4();
    students.push({name,ID,TotalMarks});
    res.redirect("/students");
    console.log(students);
});

app.get("/students/:id",(req,res)=>{
    let{id}=req.params;
    console.log(id);
    console.log(students);
    let student=students.find((s)=>id===s.ID);
    console.log(student);
    res.render("show.ejs",{student});

});

app.listen(port,()=>{
    console.log("server running sucessfully");
})