export default function solvePart1(lines: string[]): number {

    const map = new Map<number, number>();
    for (let line of lines) {
        const idx = Number(line)
        if (map.has(idx)){
            map.set(idx, (map.get(idx)! + 1))
        }
        else {
            map.set(idx, 1)
        }
    }

    const sorted = [...map].sort((a, b) => b[1] - a[1])

    return sorted[0][0] * sorted[1][0] * sorted[2][0]
    
}


