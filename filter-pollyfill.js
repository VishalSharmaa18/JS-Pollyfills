//Signature of filter function - filter bhi callback fn leta hai hai lekin for-each se farak ye hai ki filter ek naya array return krta hai jisme callback fn ke return value true hone par hi element hota hai.
//filter method me callback function ko 3 arguments milte hai - current element, index, array itself.
// filter only return when its true otherwise it will not return anything.

if(!Array.prototype.myFilter){
    Array.prototype.myFilter = function(callback){
        let result = [];
        for(let i = 0; i < this.length; i++){
            if(callback(this[i],i)===true){
                result.push(this[i])
            }
        }
        return result;
    }
}

const numbers = [1,2,3,4,5,6,7,8];

const filterNumbers = numbers.filter((n)=> n>3);
console.log(filterNumbers)