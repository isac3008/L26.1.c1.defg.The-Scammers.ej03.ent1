import Cl_Persona from "./Cl_Persona.js";

export default class Cl_Group{
private _acAges: number = 0;
private _cnPeople: number = 0;

constructor(){
    this._acAges = 0;
    this._cnPeople = 0;
}

processPeople(p: Cl_Persona): void{
    this._acAges += p.age;
    this._cnPeople++;
}

avrgAge(): number{
    return this._acAges/this._cnPeople;
}
}
