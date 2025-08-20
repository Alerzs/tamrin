//---------------------1---------------------
const evenNumbers = [1,2,3,4,5,6,7,8,9,10]

function even(numbers){
const even = numbers.filter((val) => {return val%2 === 0})
return even
}
console.log(`Question1: ${even(evenNumbers)}`)


//---------------------2---------------------
const flat =  [1,[2,[3,[4]],5]]

function flatten(numbers){
    return numbers.toString().split(',').map(Number)
}
console.log(`Question2: ${flatten(flat)}`)


//---------------------3---------------------
const sortNumbers = [5,7,2,1,6,10,9,8,11,3]

function sorting(num){
    return num.sort((a,b) => {return a-b})
}
console.log(`Question3: ${sorting(sortNumbers)}`)


//---------------------4---------------------
const propertyObject = {a:0, b:1, c:3, e:{f:4, g:5, h:{i:6, j:7,}}}

function propertyCounter(obj, cnt=0){
    Object.values(obj).map((val) => {
        cnt += 1
        if (typeof val === "object"){
            cnt -= 1
            cnt = propertyCounter(val, cnt)}
    })
    return cnt
}
console.log(`Question4: ${propertyCounter(propertyObject)}`)


//---------------------5---------------------
const stringArray = ['a','b','c','d','e','f']

function stringToObject(arr) {
    return arr.map(str => ({
      value: str,
      length: str.length
    }));
}
console.log('Question 5:')
console.log(stringToObject(stringArray))


//---------------------6---------------------
const frequency = ['a', 'b', 'a', 'c', 'b', 'a']

function freqCounter(arr){
    const otp = {}
    arr.map((val) => {
        if (Object.keys(otp).includes(val)){otp[val] += 1}
        else {otp[val] = 1}
    })
    return otp
}
console.log('Question 6:')
console.log(freqCounter(frequency))


//---------------------7---------------------
const time = ['23:10', '15:19', '16:56', '8:45', '19:08']

function formatHour(time){
    return time.map((val) => {
        let timeSplit = val.split(':')
        if (timeSplit[0] > 12) return `${timeSplit[0]%12}:${timeSplit[1]} PM`
        else return `${timeSplit[0]%12}:${timeSplit[1]} AM`
    })
}
console.log(`Question7: ${formatHour(time)}`)


//---------------------8---------------------
function isInRange(num, start, end){
    if (num >= start && num <= end) return true
    else return false
}
console.log(`Question8: ${isInRange(10,8,13)}`)


//---------------------9---------------------
function BMICalculator(weight, hight){
    bmi = weight**2/hight
    if (bmi < 23) return 'Underweight'
    else if (bmi < 45) return 'Normal'
    else if (bmi < 70) return 'Overweight'
    else return 'Obesity'
}
console.log(`Question9: ${BMICalculator(80,180)}`)


//---------------------10---------------------
function hasVowel(string){
    return /[aeiou]/i.test(string)
}
console.log(`Question10: ${hasVowel('ftyrwplg')}`)









