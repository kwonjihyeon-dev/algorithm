function solution(survey, choices) {
    // var answer = '';
    // return answer;
    // choice < 4 // 1 - +3점, 2 - +2점, 3 - +1점
    // choice > 4 // 5 - +1점, 6 - +2점, 7 - +3점
    // 4기준으로 빼고 절대값이 점수임.
    
    // 첫번째가 비동의
    
    const result = new Map();
    
    survey.forEach((personal, index) => {
        const [unagree, agree] = personal
        
        const answer = choices[index];
        let point = Math.abs(answer - 4);

        if (answer < 4) {
            let unagreeCount = result.get(unagree) || 0;
            result.set(unagree, unagreeCount + point);
        } else if (answer > 4) {
            let agreeCount = result.get(agree) || 0;
            result.set(agree, agreeCount + point);
        }
    })
    
    const personalities = [['R','T'], ['C','F'], ['J','M'], ['A','N']]
    
    const answer = [];
    
    while(answer.length < 4) {
        personalities.forEach((item) => {
            const [R, T] = item;
            const agree = result.get(R) || 0
            const unagree = result.get(T) || 0
            
            if (agree >= unagree) {
                answer.push(R)
            } else {
                answer.push(T)
            }
        })
    }
    
    return answer.join('')
}