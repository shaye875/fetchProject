export function averge(list){
   let sum = 0
   list.forEach((n)=>{
    sum+=n.price
   })
   return sum/list.length
}