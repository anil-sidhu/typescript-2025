interface CollegeType {
    name: string;
    location: string;
    students: number;
    branch: number;
}
declare var CollegeData7: Omit<CollegeType, 'students' | 'branch'>;
type APIStatus = "loading" | 'error' | 'pending' | 'success';
declare var APICall: Exclude<APIStatus, 'pending'>;
declare var APICall2: Extract<APIStatus, 'error' | 'success'>;
type RandomType = string | number | undefined | null | string[];
declare var randomData: NonNullable<RandomType>;
type SiteRole = 'Admin' | 'user' | 'guest';
declare var siteRoleOption: SiteRole;
declare var RoleName: Record<SiteRole, string>;
declare function getCollegeData(data: Partial<CollegeType>): Partial<CollegeType>;
declare function getCollegeData2(data: Required<CollegeType>): Required<CollegeType>;
declare var CollegeData4: Readonly<CollegeType>;
declare var CollegeData5: Pick<CollegeType, 'name' | 'location'>;
