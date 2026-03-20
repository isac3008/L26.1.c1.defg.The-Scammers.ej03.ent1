import Cl_Group from "./Cl_Group.js";
import Cl_Persona from "./Cl_Persona.js";
let Persona1 = new Cl_Persona(15);
let Persona2 = new Cl_Persona(14);
let Persona3 = new Cl_Persona(19);
let Persona4 = new Cl_Persona(20);
let Persona5 = new Cl_Persona(16);
let Persona6 = new Cl_Persona(18);
let Group = new Cl_Group();
Group.processPeople(Persona1);
Group.processPeople(Persona2);
Group.processPeople(Persona3);
Group.processPeople(Persona4);
Group.processPeople(Persona5);
Group.processPeople(Persona6);
let body = document.getElementById("body");
if (body)
    body.innerHTML = `El promedio de edad es de ${Group.avrgAge()}`;
