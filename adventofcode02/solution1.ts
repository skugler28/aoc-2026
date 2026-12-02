export default function solvePart1(lines: string[]) {
    console.log(lines)

    for (const line of lines) {

        const length = line.length
        const programm = line

        const order: Record<string, number> = {
            r: 1,
            o: 2,
            y: 3,
            g: 4,
            b: 5,
            v: 6,
        }

        let position = "r"
        let totalDistance = 0

        for (let nextWaypointIdx = 0; nextWaypointIdx < length; nextWaypointIdx++) {

            // wenn genau weiter dann flat +6 => ganze runde
            if (position == programm[nextWaypointIdx]) {
                totalDistance += 6
                continue;
            }

            const step = order[programm[nextWaypointIdx]] - order[position]

            if (step > 0) {
                totalDistance += step
            } else {
                totalDistance += (step + 6)
            }

            position = programm[nextWaypointIdx]

            
        }

        console.log(totalDistance)
        console.log()
    }

    

    return 'gelöst aber log';
}


