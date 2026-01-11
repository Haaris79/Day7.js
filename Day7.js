//USing asyn and await method and get url inside the information:
//Day-7-
const functionCallBackMet=async()=>{
    try{
        const response=await fetch("https://dummyjson.com/users");
        const data=await response.json();
        console.log(data);
    }catch(err){
        console.log(err)
    }
};
functionCallBackMet();

//Using async and await function get the separate list:

const selectedList=async()=>{ //this is callback using in separate details list method
    try{
        const response=await fetch("https://dummyjson.com/users");
        const {users}=await response.json();
        users.forEach(user => {
            console.log(user.firstname);
            console.log(user.email);
        });
    }catch(err){
        console.log(err);
    }
}
selectedList();


//Using asyn and await using in  object destructuring method:

const getDetails=async()=>{
    try{
        const response=await fetch("https://dummyjson.com/users");
        const data1=await response.json();
        const {users,total}=data1;
        console.log(users);
        console.log(total);
    }catch(error){
        console.log(error);
    }
}
getDetails();
