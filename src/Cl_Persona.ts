export default class Cl_Persona{
    private _age: number = 0;

    constructor(age:number){
        this._age = age;
    }

    set age(a:number){
        this._age = +a;
    }
    get age(): number {
        return this._age;
    }
}