function solution(park, routes) {
    // "방향 거리" 주어짐.
    // 공원을 벗어나거나 장애물이 있을 경우 명령 무시
    // 로봇 강아지가 모든 명령을 수행 후 놓인 위치 리턴
    
    // 처음했을 때 이동한 위치 기록해서 마지막 위치 리턴.
    // row, column 좌표 만들어서 내 위치. 장애물 위치 넣어두고. 이동했을때 좌표에 칸이 있으면 기록 
    // 명령무시는 다음 순서로 for문 넘어가는거임.
    
    const maxRow = park.length;
    const maxCol = park[0].length;
    
    let row = park.findIndex((route) => route.includes('S')) // 가로 행 = 첫번째 인덱스
    let col = park[row].indexOf('S') // 세로 행 = 두번째 인덱스
    
    const position = {
        'E': [0, 1],
        'W': [0, -1],
        'S': [1, 0],
        'N': [-1, 0]
    }
    
    for(let i=0; i < routes.length; i++) {
        const [p, count] = routes[i].split(' ')
        const c = Number(count);
        
        let pass = false;
        
        const [dr, dc] = position[p];

        for(let j = 1; j <= c; j++) {
            const nr = row + dr * j;
            const nc = col + dc * j;

            if (!park[nr] || !park[nr][nc] || park[nr][nc] === 'X') {
                pass = true
                break;
            }
        }
        
        if (pass) continue;
        row = row + (dr * c)
        col = col + (dc * c)
        
    }
    
    return [row, col]
    
}