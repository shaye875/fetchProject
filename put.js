import readLineSync from 'readline-sync'

async function put(){
    const id = readLineSync.question("which id: ")
    const title = readLineSync.question("enter title: ")
    const price = Number(readLineSync.question("enter price: "))
    const description = readLineSync.question("enter description: ")
    const image = readLineSync.question("enter image: ")
    const category = readLineSync.question("enter category: ")
    const res = await fetch(`https://fakestoreapi.com/products/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
              title:title,
              price:price,
              description:description,
              image:image,
              category:category
        })
    })
    const product = await res.json()
    console.log(product);
}