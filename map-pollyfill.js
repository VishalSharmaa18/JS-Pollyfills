//Signature of map function - map bhi callback fn leta h lekin for-each se farak ye hai ki map ek naya array return krta hai jisme callback fn ke return value hoti hai.

if(!Array.prototype.myMap){
    Array.prototype.myMap = function(callback){
        let resultArray = []
        for(let i = 0; i < this.length; i++){
            let result = callback(this[i],i)  
              resultArray.push(result)
        }
        return resultArray;
    }
}

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.myMap((n) => n * 2);

console.log(doubled);