export default function solvePart2(lines: string[]) {
    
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

    return sorted[sorted.length -3][0] * sorted[sorted.length -2][0] * sorted[sorted.length -1][0]
}


