//What is pollyfill?
//A pollyfill is a piece of code that allow older browser to use modern js features.

//for-each pollyfill
//for-each signature: Array ke har element ke  liye ek cb ko run krta hai. cb ko 3 argument milte hai: current element, index, array itself.

if(!Array.prototype.myForEach){
    Array.prototype.myForEach = function(callback){
        for(let i = 0; i < this.length; i++){
            callback(this[i],i)
        }
    }
}

const arr = [1,2,3,4,5,6];
arr.myForEach((item,index)=>{
    console.log(`At Index: ${index} Value: ${item}`)
})