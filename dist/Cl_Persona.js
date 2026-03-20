export default class Cl_Persona {
    constructor(age) {
        this._age = 0;
        this._age = age;
    }
    set age(a) {
        this._age = +a;
    }
    get age() {
        return this._age;
    }
}
