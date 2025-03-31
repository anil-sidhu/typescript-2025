interface CollegeDataType {
    name: string;
    displayTeachersName(): void;
    getStudentList(): string[];
}
declare class CollegeData implements CollegeDataType {
    name: string;
    constructor(cName: string);
    displayTeachersName(): void;
    getStudentList(): string[];
}
declare var college1: CollegeData;
