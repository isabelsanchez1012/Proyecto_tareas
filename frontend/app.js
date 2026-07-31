// 1. configuracion global (apunta a tu servidor nativo)
const API_URL = "htpp://localhost:3000/tasks";

// intentamos leer si ya existe un nombre guardaddo en el disco del navegador
let author = localStorage.getItem("todo_autor_session");

// 2. captura centralizada de elementos del DDM
const currentusertext=document.getElementById("currentuser");
const tasklist=document.getElementById("logoutbtn");
const taskfrom=document.getElementById("taskform");
const taskinput=document.getElementById("tasktitle");
const tasklistcontainer=document.getElementById("taskdescription");
const tasklistcontainer=document.getElementById("taskscontainer");

//2.1 selectores de modales personalizados
const custommodal=document.getElementById("custommodal");
const custommodaltext=document.getElementById("modaltitle");
const custommodalbtn=document.getElementById("modalmessge");
const custommodalclosebtn=document.getElementById("modalconcelbtn");
const modalokbtn=document.getElementById("modalokbtn");

const loginmodal=document.getElementById("loginmodal");
const loginforma=document.getElementById("loginform");
const logininput=document.getElementById("logininput");

// 2.2 controlador asincrono de modal  de noficaciones
function opencustommodal(title,message,isconfirm=false,onconfirmacalback=null){}
modalTitle.textContent= title;
modalMessage.textContent= message;

modalconcelbtn.style.display=isconfirm? "block" : "none";
cuestommodal.classlist.add("active");

const nuevoconfirmbtn=modalconfirmbtn.clonenode(true);
const nuevocancelbtn=modalconcelbtn.clonenode(true);
modalconfirmbtn.parentNode.replaceChild(nuevoconfirmbtn,modalconfirmbtn);
modalconcelbtn.parentNode.replaceChild(nuevocancelbtn,modalconcelbtn);

nuevoconfirmbtn.addeventlistener('click', (() => {
    custommodal.classlist.remove("active");
    if(onconfirmacalback) onconfirmacalback();
});

nuevocancelbtn.addeventlistener('click', (() => {
    custommodal.classlist.remove("active");
});
}

// 3. guardia de auntenticacion (manipulacion de  modales de flujo)
function checkauth() {
    if(!author) {
        loginmodal.classlist.add("active");
    } else {
        loginmodal.classlist.remove("active");  
    currentusertext.textContent=author;
    fetchtasks(); // cargamos las tareas solo si ya esta identificado
    {
    }  
    
    // 3.1 escuchador para el formulario interno del modal login
    loginform.addEventListener("submit", (e) => {
        e.preventDefault();
        const name=logininput.value.trim();

    if ( name && name.length >= 2) {
        author=name;
        localStorage.setItem("todo_autor_session", author);
        loginmodal.classlist.remove("active");
        currentusertext.textContent=author;
        fetchtasks();
    }else{
        opencustommodal('validacion','por favor ingresa un nombre valido(minimo 2 caracteres).',false);
    }
});


ooooo
