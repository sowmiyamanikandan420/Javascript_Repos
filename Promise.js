function goShop(){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            let go=true
            if(go){
                resolve("going for Shpping")
            }
            else{
                reject("not going")
            }
          }, 3500);
     })

}


 function shopping(){
     return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let shop= true
            if(shop){
                resolve("Doing shopping")
            }
            else{
                reject("not started")
            }
          }, 5000);
      })
     }

     function backShop(){
        return new Promise((resolve,reject)=>{
            setTimeout(() => {
                let back=true
                if(back){
                    resolve("Completed Shopping")           
             }
             else{
                    reject("Not yet Completed")
             }
            }, 2500);
        })
        
     }

     // goShop().then((el)=>{console.log(el);return shopping()})
    //       .then((el)=>{console.log(el);return backShop()})
    //       .then((el)=>{console.log(el);console.log("HAppy shopping")})
    //       .catch((err)=>{console.log("ERROR :",err)})

    
       async function demo(){
        try{
            const a=await goShop()
            console.log(a);
            const b=await shopping()
            console.log(b);
            const c=await backShop()
            console.log(c);
        }
        catch(err){
            console.log("ERROR :",err);
        }
     }
       demo()

   
        
     