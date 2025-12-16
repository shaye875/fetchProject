import readLineSync from 'readline-sync'

async function Delete(){
    try{
    const id = readLineSync.question("which id: ")
    const res = await fetch(`https://fakestoreapi.com/products/${id}`,{
        method:"DELETE"
    })
    console.log("Delete Ok");
    }catch(err){
        console.error("id not found",err);
    }
}