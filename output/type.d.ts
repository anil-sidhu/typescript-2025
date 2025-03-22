type DataType = {
    name: string;
    email: string;
};
interface a {
    name: string;
}
interface b extends a {
    email: string;
}
declare var empData1: DataType;
declare var studentData1DataType: {
    name: string;
    email: string;
};
