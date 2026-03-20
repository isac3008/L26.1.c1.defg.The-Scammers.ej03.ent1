import Cl_Group from "./Cl_Group.js";
import Cl_Persona from "./Cl_Persona.js";


let Persona1: Cl_Persona = new Cl_Persona(15);
let Persona2: Cl_Persona = new Cl_Persona(14);
let Persona3: Cl_Persona = new Cl_Persona(19);
let Persona4: Cl_Persona = new Cl_Persona(20);
let Persona5: Cl_Persona = new Cl_Persona(16);
let Persona6: Cl_Persona = new Cl_Persona(18);
let Group: Cl_Group = new Cl_Group();

Group.processPeople(Persona1);
Group.processPeople(Persona2);
Group.processPeople(Persona3);
Group.processPeople(Persona4);
Group.processPeople(Persona5);
Group.processPeople(Persona6);

let body = document.getElementById("body");
if(body) body.innerHTML = `El promedio de edad es de ${Group.avrgAge()}`