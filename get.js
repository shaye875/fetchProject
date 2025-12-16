import { averge } from "./utils.js"
import readLineSync from 'readline-sync'

async function getA(){
    const res = await fetch("https://fakestoreapi.com/products")
    const rezult = await res.json()
    const list = rezult.filter((p)=>{
        if(p.price>=50){
            return p
        }
    })
    list.sort((a,b)=>b.price-a.price)
    console.log({
        numOfProduct:list.length,
        product:list,
        avergePrice:averge(list)
    });
}

async function getB(){
    try{
        const id = readLineSync.question("whice id: ")
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        const product = await res.json()
        for(let k in product){
            console.log(k,product[k]);
        }
    }catch(err){
        console.error("ID not found",err);
    }
}
getA()