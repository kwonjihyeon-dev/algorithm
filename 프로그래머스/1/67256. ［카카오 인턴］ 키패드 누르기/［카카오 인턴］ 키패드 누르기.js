function solution(numbers, hand) {
    // 두 엄지손가락의 현재 키패드의 위치에서 더 가까운
    // 거리계산. 이전에 좌석 배치처럼 ?
    // 엄지손가락의 거리가 같다면, 오른손잡이는 오른손 엄지손가락, 왼손잡이는 왼손 엄지손가락을 사용
    // 13분
    var answer = '';
    
    // 2,5,8,0일때 왼, 오 위치
    // 매번 거리 계산이 맞겠지 ? 대신 상하좌우니까. 음 4*3 배열 만들어놓고 순서를 넣어두고.? 그럼 2,5,8,0일떄 순서 비교하면 ?
    
    const pads = Array.from({ length: 4}, () => Array(3).fill(-1))
    const points = { 1: [0, 0], 2: [0, 1], 3: [0, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2], 7: [2, 0], 8: [2, 1], 9: [2,2], '*': [3,0],0: [3, 1], '#': [3, 2] }
    
    const result = [];
    // 0, 1
    const mp = [-1 ,1, -1, 1] // 상하 좌우
    const targets = [2,5,8,0];
    
    let left = [3, 0]
    let right = [3, 2];
    
    numbers.forEach((number, index) => {
        if (targets.includes(number)) {
            // 2,5,8,0
            const [row, col] = points[number]
            const [rowR, colR] = right 
            const [rowL, colL] = left
            
            const rightD = Math.abs(row - rowR) + Math.abs(col - colR)
            const leftD = Math.abs(row - rowL) + Math.abs(col - colL)
            if (leftD < rightD) {
                left = points[number]
                result.push('L')
            } else if (leftD > rightD) {
                right = points[number]
                result.push('R')
            } else {
                if (hand === 'left') {
                    left = points[number]
                    result.push('L')
                } else {
                    right = points[number]
                    result.push('R')
                }
            }
        } else if (number % 3) {
            // 1,4,7
            left = points[number]
            result.push('L')
        } else {
            right = points[number]
            result.push('R')
        }
    })
    
    return result.join('');
}