function solution(today, terms, privacies) {
    // 개인정보 번호 오름차순으로 배열로 출력
    // 오늘 기준 개월수 더하면 내년으로 넘어가는 거 고려해야함.
    // 오늘 기준 + 몇 개월 = 수집일자를 넘었는 지 확인
    const months = [0,1,2,3,4,5,6,7,8,9,10,11,12];
    const store = new Map()
    
    for (const term of terms) {
        const  [privacy, month] = term.split(' ')
        store.set(privacy, Number(month))
    }
    
    const [yearT, monthT, dateT] = today.split('.')
    
    const result = []
    
    privacies.forEach((privacy, index) => {
        const [date, term] = privacy.split(' ')
        
        
        let [year, month, dates] = date.split('.');
        let yearN = Number(year)
        let monthN = Number(month)
        const standard = store.get(term);

        const increaseMonth = (monthN + standard) % 12
        if ((monthN + standard) > 12) {
            yearN += Math.floor((monthN + standard) / 12)
            if (increaseMonth) {
                monthN = increaseMonth
            } else {
                yearN -=1
                monthN = 12
            }
        } else {
            monthN = monthN + standard
        }
        
        const last = `${yearN}.${monthN}.${dates}`
        
        if (Number(yearT) > yearN) {
            result.push(index + 1)
        } else if (Number(yearT) === yearN)  {
            // 년도가 같으면
            if (Number(monthT) > monthN) {
                result.push(index + 1)
            } else if (monthN === Number(monthT)) {
                if (Number(dateT) >= Number(dates)) {
                    result.push(index + 1)
                }
            }
        }
    })

    
    return result;
}