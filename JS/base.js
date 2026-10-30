function jsq(fh) {
    var baseLong,   //长度
        baseWide,   //宽度
        baseTall,   //高度
        baseStorey, //层数
        spec,thk,   //规格，厚度
        basePrice,  //管材单价
        baseProfit,//利润
        
        cdsl,       //长总数
        wideNum,    //宽总数
        tallNum,    //高总数
        personPrice;//人工成本
    baseLong = parseFloat(document.base.baseLong.value);
    baseWide = parseFloat(document.base.baseWide.value);
    baseTall = parseFloat(document.base.baseTall.value);
    baseStorey = parseFloat(document.base.baseStorey.value);
    spec = parseFloat(document.base.spec.value);
    thk = parseFloat(document.base.thk.value);
    basePrice = parseFloat(document.base.basePrice.value);
    baseProfit = parseFloat(document.base.baseProfit.value);
    //快递费用
    var express = ((baseLong * baseWide * baseTall) / 12000) * 3 + 8;
    var chaochangg = baseLong + baseWide + baseTall;
    //超长费
    if (chaochangg >= 180) {
        express = express + 30;
    } 

    //利润
    //限制利润在0.75以上
    // if(baseProfit > 0.75){
    //     baseProfit = 0.75;
    // }
    //钢板成本
    var steelCB = (((baseLong + 5 ) / 100) * ((baseWide +5 ) / 100)) * 90;
    var steelLR = steelCB / 0.75;

    //计算长度的总数cdsl
    if (baseWide <= 10) {
        cdsl = 2;
    }else if (10 < baseWide && baseWide <= 20) {
        cdsl = 3;
    }else if (20 < baseWide && baseWide <= 30) {
        cdsl = 4;
    } else if (30 < baseWide && baseWide <= 40) {
        cdsl = 5;
    } else if (40 < baseWide && baseWide <= 50) {
        cdsl = 6;
    } else if (50 < baseWide && baseWide <= 60) {
        cdsl = 7;
    } else if (60 < baseWide && baseWide <= 70) {
        cdsl = 8;
    } else if (70 < baseWide && baseWide <= 80) {
        cdsl = 9;
    } else if (80 < baseWide && baseWide <= 90) {
        cdsl = 10;
    } else if (90 < baseWide && baseWide <= 100) {
        cdsl = 11;
    } else if (100 < baseWide && baseWide <= 110) {
        cdsl = 12;
    } else if (110 < baseWide && baseWide <= 120) {
        cdsl = 13;
    } else if (120 < baseWide && baseWide <= 130) {
        cdsl = 14;
    } else if (130 < baseWide && baseWide <= 140) {
        cdsl = 15;
    } else if (140 < baseWide && baseWide <= 150) {
        cdsl = 16;
    } else if (150 < baseWide && baseWide <= 160) {
        cdsl = 17;
    } else if (160 < baseWide && baseWide <= 170) {
        cdsl = 18;
    } else if (170 < baseWide && baseWide <= 180) {
        cdsl = 19;
    }else if (baseWide == '') {
        alert("请输入宽度！");
    } else {
        alert("暂时只做宽180cm以内");
    }
    if(baseTall >= 15){
        cdsl = cdsl + 2;
    }
    //宽总数
    var storeyWide;
    if(baseLong < 80 ){
        tallNum = 4;
        if (baseTall < 15) {
            wideNum = 2 ;
        } else if (baseTall >= 15) {
            wideNum = 4;
            storeyWide = baseWide * (wideNum - 2);
        }
    }else if(baseLong >= 80 && baseLong <= 180){
        tallNum = 6;
        if (baseTall < 15) {
            wideNum = 3 ;
        } else if (baseTall >= 15) {
            wideNum = 6;
            storeyWide = baseWide * (wideNum - 3);
        }
    }else if(baseLong >= 180 && baseLong <= 240){
        tallNum = 8;
        if (baseTall < 15) {
            wideNum = 4 ;
        } else if (baseTall >= 15) {
            wideNum = 8;
            storeyWide = baseWide * (wideNum - 4);
        }
    }else if(baseLong = null){
        alert("请输入长度");
    }else{
        alert("长度超过240厘米请与客户沟通分开制作");
    }
    //计算长宽高的成本并输出
    var longLength = baseLong * cdsl;
    var wideLength = baseWide * wideNum;
    var highLength = baseTall * tallNum;
    
    //管成本
    var ductCB;
    var storeyLong;
    if (baseStorey==1) {
        ductCB = (longLength + wideLength + highLength) / 100 * basePrice;
    }else if (baseStorey == 2 ){
        cdsl = cdsl - 4;
        twoCB = baseLong * cdsl;
        ductCB = (longLength + wideLength + highLength + twoCB) / 100 * basePrice;
    }else if(baseStorey > 2 ){
        //计算每层管材长度
        cdsl = cdsl -2 ;
        storeyLong = baseLong * cdsl;
        chang = storeyLong * baseStorey;
        kuan = storeyWide * baseStorey;
        ductCB = ((storeyLong * baseStorey) + (storeyWide * baseStorey) + highLength) / 100 * basePrice;
        
    }else{
        alert("层数必须是大于0的自然数");
    }
    
    
    
    personPrice = 20;//人工成本最低价
    for (let i = 1 ; i < baseStorey; i++) {
        personPrice = personPrice + 5;
    }
    
    //人工成本
    if(500 > ductCB && ductCB >= 200){
        personPrice = personPrice + 10;
    }else if(1000 > ductCB && ductCB >= 500){
        personPrice = personPrice + 20;
    }else if(ductCB >= 1000){
        personPrice = personPrice + 30;
    }else{
        personPrice = personPrice;
    }

    //不加钢板总成本
    var sum , long;
    if(tallNum == 4){
        long = longLength + wideLength + highLength - 2.5*6;
    }else if(tallNum == 6){
        long = longLength + wideLength + highLength - 2.5*10;
    }else if(tallNum == 8){
        long = longLength + wideLength + highLength - 2.5*14;
    }else{
        long = longLength + wideLength + highLength - 2.5*6;
    }
    
    sum = (ductCB + express + personPrice) /baseProfit;
    if (fh == "gcb") {
        document.base.gcb.value = sum.toFixed(2);
        
        // document.form1.gcb.value = cdsl;
        //  document.form1.gcb.value = express;
    } else if (fh == "gb") {

        //加钢板
        var gangban = steelLR * baseStorey;
        var steelSum = sum + gangban;
        
        document.base.gb.value = steelSum.toFixed(2);
    }else if (fh == "gbd") {

        //每米重量
        var meimi = ((spec * 4 - thk * 4 ) * thk *0.00785).toFixed(3);
        var zhong = meimi * long / 100;
        
        document.base.gbd.value = zhong.toFixed(3);
    }


}