function solution(dartResult) {
    let scores = [];
    let prev = 0;
    let total = 0;
    const prevScores = [];
    const words = ['S', 'D', 'T', '*', '#'];
    
    for (const dart of dartResult) {
        if (words.includes(dart)) {
            const score = Number(scores.join(''));
            switch (dart) {
                case 'S':
                    prev = score;
                    break;
                case 'D':
                    prev = score * score;
                    break;
                case 'T':
                    prev = score * score * score;
                    break;
                case '*':
                    const origin = prevScores.pop()
                    if (prevScores.length) {
                        const prevOrigin = prevScores.pop();
                        prevScores.push(prevOrigin * 2)
                    }
                    prev = origin * 2;
                    break;
                case '#':
                    prev = (prevScores.pop()) * -1;
                    break;
            }
            prevScores.push(prev);
            scores = []
        } else {
            scores.push(dart)
        }
    }
    
    return prevScores.reduce((acc, cur) => acc + cur, 0)
}