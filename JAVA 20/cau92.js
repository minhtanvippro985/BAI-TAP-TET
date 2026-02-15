let inputnumber = +prompt("Nhap so cua ban");


if(inputnumber % 2 == 0 && inputnumber % 3 !== 0){
    console.log(`${inputnumber} chia het cho 2`);
}else if(inputnumber % 3 == 0 && inputnumber % 2 !== 0){
      console.log(`${inputnumber} chia het cho 3`);
}else if(inputnumber % 6 == 0){
    console.log(`${inputnumber} chia het cho 2 va 3`)
}