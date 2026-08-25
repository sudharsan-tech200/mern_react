import fs from "fs";
import path from "path"

fs.writeFileSync("student.txt" , "hi");

const data =  fs.readFileSync("student.txt" , "utf8");

console.log( "file data" , data);

fs.appendFileSync("student.txt" , "surya");

