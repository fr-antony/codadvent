import { exportEnfants } from "../src/enfants";

function repeat(c: string, times: number): string {
    return c.repeat(Math.max(0, times));
}

type ChildTestCase = {
    input: string | null;
    expectedResult: boolean;
};

const childBehaviorTestCases: ChildTestCase[] = [
    { input: null, expectedResult: false },
    { input: 'xA', expectedResult: false },
    { input: '', expectedResult: false },
    { input: '+', expectedResult: true },
    { input: '-', expectedResult: false },
    { input: '++', expectedResult: true },
    { input: '+-', expectedResult: false },
    { input: '++-', expectedResult: true },
    { input: '+--', expectedResult: false },
    { input: '----', expectedResult: false },
    { input: '++++', expectedResult: true },
    { input: '++--', expectedResult: false },
    { input: '+-+', expectedResult: true },
    { input: repeat('+', 100) + repeat('-', 50), expectedResult: true },
    { input: repeat('+', 50) + repeat('-', 100), expectedResult: false },
    { input: repeat('+', 50) + repeat('-', 50), expectedResult: false },
    { input: repeat('+', 100) + repeat('-', 100), expectedResult: false },
    { input: repeat('+', 150) + repeat('-', 140), expectedResult: true },
    { input: repeat('+', 80) + repeat('-', 120), expectedResult: false },
];

describe('A.B', () => {
    test.each(childBehaviorTestCases)(
        'returns $expectedResult for input "$input"',
        ({ input, expectedResult }) => {
            expect(exportEnfants.enfants(input)).toBe(expectedResult);
        }
    );
});
