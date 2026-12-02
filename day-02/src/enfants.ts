export class exportEnfants {
    public static enfants(request: string | null | undefined): boolean {
        if (request === null || request === undefined || request.length === 0) return false;

        let goodAction = 0;
        let badAction = 0;

        for (let i = 0; i < request.length; i++) {
            const index = request.charAt(i);
            if (index === '+') goodAction++;
            else if (index === '-') badAction++;
            else return false;
        }

        return goodAction > badAction;
    }
}
