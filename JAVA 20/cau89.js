let numberInput = 0 ;



do{
    numberInput = +prompt("Nhap so cua ban vao day");


}while(isNaN(numberInput));

if(numberInput <= 1){
    console.log(`so ${numberInput} khong phai so nguyen to`);
}else if(numberInput >= 2){
   for (let i = 2 ; i <= Math.sqrt(numberInput) ; i++){
        if(numberInput % i == 0){
            console.log(`khong phai so nguyen to`);
            break ;
        } else {
            console.log(`la so nguyen to`)
        }
   }
}