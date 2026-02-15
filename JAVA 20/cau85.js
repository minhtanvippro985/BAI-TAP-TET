let array = [0.5,2.5,4,6,8,9,11,13];


for(let i = 0 ; i < array.length ; i++){
    if(array[i] % 1 == 0){
        console.log(`${array[i]} la so nguyen`);
    } else {
        console.log(`${array[i]} khong phai so nguyen`)
    }
}