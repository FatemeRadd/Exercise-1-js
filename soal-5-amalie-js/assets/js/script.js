let totalPrice = 150000;
let shippingCost;
if (totalPrice < 100000) {
  shippingCost = 20000;
  console.log("هزینه ارسال: ۲۰ هزار تومان");
} else if (totalPrice >= 100000 && totalPrice <= 200000) {
  shippingCost = 10000;
  console.log("هزینه ارسال: ۱۰ هزار تومان");
} else {
  shippingCost = 0;
  console.log("ارسال رایگان! هزینه ارسال: ۰ تومان");
}

console.log("هزینه نهایی ارسال =", shippingCost, "تومان");
