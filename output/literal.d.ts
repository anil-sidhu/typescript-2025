declare var studentInfo1: string;
type CityType = 'delhi' | 'gurgaon' | 'noida';
declare var examCenter: CityType;
type Dice = 1 | 2 | 3 | 4 | 5 | 6;
declare var dice: Dice;
declare function useDice(): Dice;
declare function getExamCenter(center: CityType): CityType;
