let input = prompt("Nhap so cua ban");
input = input.trim()
if(isNaN(input)){
    console.log(`${input} la string`);
    alert(`${input} la string`);

}else if(input === undefined || input === ""){
    alert("null")   
}else if(!isNaN(input)){
    console.log(`${input} la mot so`);
    alert(`${input} la so`);
}
