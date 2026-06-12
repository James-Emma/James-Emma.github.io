function jsqL(fhG) {
    var MobileLong, MobileWide, wideNum, MobilePrice, MobileWheel, MobileProfit, personPrice;
    MobileLong = parseFloat(document.MobileBase.MobileLong.value);//长
    MobileWide = parseFloat(document.MobileBase.MobileWide.value);//宽
    MobilePrice = parseFloat(document.MobileBase.MobilePrice.value);//管成本
    MobileWheel = parseFloat(document.MobileBase.MobileWheel.value);//轮成本
    MobileProfit = parseFloat(document.MobileBase.MobileProfit.value);//利润
    //限制利润在0.8以上
    if(baseProfit > 0.75){
        baseProfit = 0.75;
    }
    if(MobileLong < 60){
        wideNum = 2;
    }else if(60 <= MobileLong < 120 ){
        wideNum = 3;
    }else if(120 <= MobileLong < 180 ){
        wideNum = 4;
    }else if(180 <= MobileLong < 240 ){
        wideNum = 5;
    }else if(300 <= MobileLong < 360 ){
        wideNum = 6;
    }else if(360 <= MobileLong < 420 ){
        wideNum = 7;
    }else{
        wideNum = 10;
    }
    //计算支撑数量
    if (MobileWide <= 30) {
        zcsl = 4;
    } else if (30 < MobileWide && MobileWide <= 40) {
        zcsl = 5;
    } else if (40 < MobileWide && MobileWide <= 50) {
        zcsl = 6;
    } else if (50 < MobileWide && MobileWide <= 60) {
        zcsl = 7;
    } else if (60 < MobileWide && MobileWide <= 70) {
        zcsl = 8;
    } else if (70 < MobileWide && MobileWide <= 80) {
        zcsl = 9;
    } else if (80 < MobileWide && MobileWide <= 90) {
        zcsl = 10;
    } else if (90 < MobileWide && MobileWide <= 100) {
        zcsl = 11;
    }else if (100 < MobileWide && MobileWide <= 110) {
        zcsl = 12;
    }else if (110 < MobileWide && MobileWide <= 120) {
        zcsl = 13;
    }else if (120 < MobileWide && MobileWide <= 130) {
        zcsl = 14;
    }else if (130 < MobileWide && MobileWide <= 140) {
        zcsl = 15;
    }else if (140 < MobileWide && MobileWide <= 150) {
        zcsl = 16;
    }else if (150 < MobileWide && MobileWide <= 160) {
        zcsl = 17;
    }else if (160 < MobileWide && MobileWide <= 170) {
        zcsl = 18;
    }else if (170 < MobileWide && MobileWide <= 180) {
        zcsl = 19;
    } else if (MobileWide == '') {
        alert("请输入宽度！");
    } else {
        alert("暂时只做宽180cm以内，如需增加其他宽度，请联系管理员");
    }

    //计算管总成本
    var zongMobileLongdu = MobileLong * zcsl + MobileWide * wideNum ;

    var MobilePriceCost = zongMobileLongdu / 100 * MobilePrice;
    //计算快递成本：
    var expressCost = (MobileLong * MobileWide * 15) / 12000 * 2 + 8 ;

    var ductCB = (MobilePriceCost + MobileWheel + expressCost) / MobileProfit;
    personPrice = 20;//人工成本最低价
    //人工成本
    if(500>ductCB>=200){
        personPrice = personPrice + 10;
    }else if(1000>ductCB>=500){
        personPrice = personPrice + 20;
    }else if(ductCB>=1000){
        personPrice = personPrice + 10;
    }else{
        personPrice = personPrice;
    }
    
    // 计算报价：
    var sum = (MobilePriceCost + MobileWheel + expressCost + personPrice) / MobileProfit;

    // 输出报价
    if (fhG == "gcb") {
        document.MobileBase.gcb.value = sum.toFixed(2);
        // document.MobileBase.gcb.value = expressCost;
    }


}