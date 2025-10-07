const quotesAPI= fetch('https://jsonplaceholder.typicode.com/users')
quotesAPI.then((response)=>response.json)
.then((data)=>{
    console.log('Quotes data:',data)

})



console.log(quotesAPI) 