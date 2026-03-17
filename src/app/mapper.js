// import Image from 'next/image'
// import { Inter } from 'next/font/google'
// const inter = Inter({ subsets: ['latin'] })

// import * as XLSX from "xlsx";
var XLSX = require("xlsx");
// const fs = require("fs");
const { readFile, writeFile } = require("fs/promises");

let filename = "./files/data.json";
// ("files/data.json");
// let workbook = fs.readFile(filename).then();
readFile(filename, "utf8").then((json) => {
  const mapData = JSON.parse(json);
  // console.log(mapData.length);
  mapData.forEach((item) => {
    // console.log(item.assetName);
  });
});
// , (error, data) =>
//   error ? console.error(error) : console.log(data)
// );
// console.log(workbook);

// export default function Mapper() {

//   return (<></>)
// }
