
/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
 var extension = fileName.split(".");
 var lastItem = extension.pop()
var formatList = ["pdf","docx"];

if(fileName.startsWith("#") || formatList.includes(lastItem) ){
    console.log("Store")
}
else {
    console.log("Delete")
}