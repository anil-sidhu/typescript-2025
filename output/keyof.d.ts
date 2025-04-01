type PersonT = {
    name: string;
    age: number;
    isEmp: boolean;
};
declare let PersonData: PersonT;
type PersonX = keyof PersonT;
declare let PersonDataX: keyof PersonT;
declare let UserX: keyof typeof PersonData;
