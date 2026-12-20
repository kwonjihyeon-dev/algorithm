function solution(dirs) {
    // 캐릭터가 처음 걸어본 길의 길이
    // 막다른 길은 명령 무시
    // 안가본 곳 - 좌표에 체크해서 가본 곳 1 (안가본 곳 - 0) 합계 구함 -> X
    // Set으로
    
    const routes = new Set();
    
    let origin = [0,0];
    const position = {U: [-1, 0] , D:[1, 0], L: [0, -1], R: [0, 1]};
    
    for (const d of dirs) {
        const [row, col] = position[d];
        const [rowO, colO] = origin;
        const nr = rowO + row;
        const nc = colO + col;
        if (nr < -5 || nr > 5 || nc < -5 || nc > 5) {
            
        } else {
            routes.add(`${rowO},${colO}>${nr},${nc}`);
            routes.add(`${nr},${nc}>${rowO},${colO}`)
            origin[0] = nr;
            origin[1] = nc;
        }
    }
    
    return routes.size / 2
    
}