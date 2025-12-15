//-1 
const { log, error } = require('console');
const path = require ('path')
const pathdir = __dirname ;
const pathfile = __filename ; 
function logs (){
    console.log({pathdir,pathfile})
}
logs(); 
//-2 
function file (){
    console.log(path.basename(__filename))
}

file();

 //-3
function buildObj(){
    console.log(path.parse(pathfile))
} 
buildObj();

//-4
function ext(){
    console.log(path.extname(pathfile))
}
ext();

//-5

function parses (){
    console.log(path.parse(__filename).name)
    console.log(path.parse(__filename).ext)
}
parses();

//-6
function  absolute (){
    console.log(path.isAbsolute(__filename))
}
absolute(); 

//-7
function joinSegments (){
    console.log(path.join("src","components","App.js"))
}
joinSegments();

//-8 
function resolvefn (){
    console.log(path.resolve("./index.js"));
}
resolvefn();

//-9 
function joinFn (){
    console.log(path.join("folder1","folder2","file.txt"));
}
joinFn();

//-10
const fs = require('fs')

fs.unlink('./file.txt',(error)=>{
    if(error){
        console.log(error);
    }
    console.log("The file.txt is deleted");  
})

//-11
function create (){
    fs.mkdirSync('./createdfile',(error)=>{
        console.log(error)
    })
    console.log("Success");
}
create()
//-12
const {EventEmitter} = require('events');
const event = new EventEmitter();

event.on("sayWelcome",()=>{
    console.log("Welcome event triggered!")
})
event.emit("sayWelcome")

//-13
event.on("login",(userName)=>{
    console.log(`user logged in : ${userName}`)
})
event.emit("login","Ahmed")

//-14
let pathF = path.resolve('./notes.txt')
// console.log(pathF);

fs.readFile(pathF,{encoding:"utf-8"},(err,data)=>{
    if (err){
    }
    else{
        console.log({data});
    }
})

//-15
function write (){
    fs.writeFile('./async.txt',"Async save",(error)=>{
    if(error){
    console.log(error)
    }
    })
}
write();

//-16
function exists(path) {
  return fs.existsSync(path);
}
console.log(exists("./notes.txt"));

//-17
const os = require ('os')
function osPlatform (){
    return{
        "Platform":os.platform(),
        "Arch":os.arch()
    }
}
console.log(osPlatform())