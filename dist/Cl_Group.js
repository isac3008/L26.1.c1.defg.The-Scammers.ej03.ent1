export default class Cl_Group {
    constructor() {
        this._acAges = 0;
        this._cnPeople = 0;
        this._acAges = 0;
        this._cnPeople = 0;
    }
    processPeople(p) {
        this._acAges += p.age;
        this._cnPeople++;
    }
    avrgAge() {
        return this._acAges / this._cnPeople;
    }
}
