//players - 1등부터 순서대로 나열된 배열
// callings - 앞사람을 추월한 선수 목록
function solution(players, callings) {
    // 100,000,000 - 1억이라 반복문 두번 안될 것 같음.
    // 해시로 해야할것같은데,
    
    const runners = new Map();
    
    players.forEach((player, index) => {
        runners.set(player, index) // 원래 등수: { 선수명, 원래 랭킹 }
    })
    
//     callings.forEach((player) => {
//         const moving = runners.get(player);
//         const originalRank = --moving.rank;
//         moving.rank = originalRank;
//         console.log(player, moving, originalRank)
//         runners.set(player, moving);
//         const origin = runners.get(players[originalRank]);
//         ++origin.rank;
//         runners.set(players[originalRank], origin);
//         console.log(players[originalRank], origin)
//         console.log('-----------')
//     })
    
    const result = [...players];
    callings.forEach((player) => {
        const rank = runners.get(player)
        const origin = result[rank - 1];
        const moving = result[rank];
        result[rank - 1] = moving;
        result[rank] = origin
        runners.set(moving, rank - 1)
        runners.set(origin, rank)
    })
    
    console.log(result)
    
    return result
    
}