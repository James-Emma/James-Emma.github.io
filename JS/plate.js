function jsqP(gcbP) {
    var plateLong, plateWide, plateTall, platePrice, personPrice, plateProfit;
    plateLong = parseFloat(document.plate.plateLong.value);//长
    plateWide = parseFloat(document.plate.plateWide.value);//宽
    plateTall = parseFloat(document.plate.plateTall.value);//高
    platePrice = parseFloat(document.plate.platePrice.value);//每平米成本
    plateProfit = parseFloat(document.plate.plateProfit.value);//利润
    //限制利润在0.8以上
    // if(baseProfit > 0.75){
    //     baseProfit = 0.75;
    // }
    //计算管总成本
    var num1 = plateLong+plateTall;
    var num2 = plateWide+plateTall;
    var sum = num1 * num2;
    var guanSum = sum/10000 * platePrice;
    //计算快递成本：
    var expressCostplate = (plateLong * plateWide * plateTall) / 12000 * 3 + 8 ;
    

    //人工成本
    for (let i = 0; i <= plateTall; i++) {
        if(plateTall <= 10){
            personPrice = 10;
        }else{
            personPrice = plateTall;
        }
    }
    if(500>plateTall>=100){
        personPrice = personPrice + 10;
    }else if(1000>plateTall>=500){
        personPrice = personPrice + 20;
    }else if(plateTall>=1000){
        personPrice = personPrice + 30;
    }else{
        personPrice = personPrice;
    }
    // 计算报价：
    var sumP = (guanSum + expressCostplate + personPrice) / plateProfit;
    // 输出报价
    if (gcbP == "plateOutPut") {
        document.plate.plateOutPut.value = sumP.toFixed(2);
        // document.form2.gcb.value = expressCost;
    }


}