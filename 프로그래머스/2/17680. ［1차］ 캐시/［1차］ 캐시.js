function solution(cacheSize, cities) {
    const caches = [] // cacheSize개가 맥스
    
    const Cities = cities.map((city) => city.toLowerCase())
    let total = 0
    
    if (cacheSize < 1) {
        return 5 * cities.length
    }
    
    Cities.forEach((city) => {
        let hited = caches.findIndex((target) => target === city)
        if (hited > -1) {
            total += 1
            caches.splice(hited, 1)
            caches.push(city)
        } else {
            total += 5;
            if (caches.length >= cacheSize) {
                caches.shift();   
            }
            caches.push(city)
        }
    })
    
    return total
}