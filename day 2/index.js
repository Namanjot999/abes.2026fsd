import fs, { read } from 'fs';
// console.log(fs);



const writeFileSync = ()=>{
    try{
        fs.writeFileSync(path,data);
        console.log("DAta has been written successfully");
    }
    catch(err){
        console.log("Error while writing data:",err);
    }
    console.log("inside the fun");
    fs.writeFileSync(path,data);
    console.log("DAta has been written successfully");
}
const readFileSync = (path)=>{
    const data = fs.readFileSync(path,"utf-8");
    console.log(data);
}
readFileSync("./example.txt");
// writeFileSync("./example.txt","This data is written thriugh sync fun:'writeFileSync'");