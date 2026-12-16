function solution(dartResult) {
    // 접근 주석에 입력 크기와 값의 범위, 한 단계에서 찾아봐야 하는 것, 구조
    // s - 1제곱, d - 2제곱, t - 3제곱
    // 스타상 - 직전 점수 * 2
    // # - 직전 점수 마이너스
    
    // 16분
    // S, D, T 앞에 숫자랑 짝으로 분리.
    
    let total = 0;
    let darts = [];
    let scores = [];
    let prev = 0;
    
    for(const s of dartResult) {
        console.log(darts, scores, s)
        if (['S', 'D', 'T'].includes(s)) {
            let score = Number(darts.join(''));
            switch(s) {
                case 'S':
                    break;
                case 'D':
                    score = score * score;
                    break;
                case 'T':
                    score = score * score * score;
                    break;   
            }
            scores.push(score)
            darts = []
        } else if (['*', '#'].includes(s)) {
            const prev = scores.pop();
            if (s === '*') {
                if (scores.length) {
                    const pprev = scores.pop();
                    scores.push(pprev * 2)
                }
                scores.push(prev * 2)
            } else {
                scores.push(prev * -1)   
            }
        } else {
            darts.push(s)
        }
    }

    return scores.reduce((acc, cur) => acc + cur, 0)
}