interface CollegeType {
    name: string;
    location: string;
    students: number;
    branch?: number;
}
declare function getCollegeData(data: Partial<CollegeType>): Partial<CollegeType>;
declare function getCollegeData2(data: Required<CollegeType>): Required<CollegeType>;
declare var CollegeData4: Readonly<CollegeType>;
declare var CollegeData5: Pick<CollegeType, 'name' | 'location'>;
