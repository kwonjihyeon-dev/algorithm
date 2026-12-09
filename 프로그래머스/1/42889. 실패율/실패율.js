function solution(N, stages) {
    // 전체 스테이지의 개수 N,
    // 게임을 이용하는 사용자가 현재 멈춰있는 스테이지의 번호가 담긴 배열 stages
    
    // 실패율 : 스테이지에 도달했으나 아직 클리어하지 못한 플레이어의 수 / 스테이지에 도달한 플레이어 수
    // 실패율이 높은 스테이지순으로 정렬. 실패율이 같을 경우 스테이지 오름차순
    
    const users = Array(N + 1).fill(0) // 해당 스테이지에 있는 유저 수
    
    stages.map((stage) => {
        const idx = stage - 1
        users[idx]++;
    });
    
//     const result = [] // {stage: 1, failure: 1}
    
//     for (let i = 1; i <=N; i++) {
//         if (users.has(i)) {
//             const stage = users.get(i);
//             const failure = stage / stages.length;
//             users.set(i, failure)
//         } else {
//             users.set(i, 0)
//         }
//     }
    
    let reached = 0;
    
    const result = [];
    users.map((item, idx) => {
        const stage = idx + 1;
        const cur = item;
        const tried = stages.length - reached;
        if (idx >= N) return;
        result.push({ stage, failed: cur / tried })
        reached += item;
    })
    
    
    
    result.sort((a, b) => {
        if (a.failed === b.failed) {
            return a.stage - b.stage
        } else {
            return b.failed - a.failed 
        }
    })
    
    
    return     result.map((item) => item.stage)
}