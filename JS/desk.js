function jsqD(desk) {
    var deskLong, deskWide, deskTall, deskPrice,deskArtificial, deskProfit,lacquer = 20;
    deskLong = parseFloat(document.desk.deskLong.value);//长
    deskWide = parseFloat(document.desk.deskWide.value);//宽
    deskTall = parseFloat(document.desk.deskTall.value);//高
    deskPrice = parseFloat(document.desk.deskPrice.value);//管成本
    deskProfit = parseFloat(document.desk.deskProfit.value);//利润
    deskArtificial = parseFloat(document.desk.deskArtificial.value);//人工
    

    var oilCB = (deskLong/100 * deskWide/100 * 2 +
        deskLong/100 * deskTall/100 *2+
        deskWide/100 * deskTall/100 * 2)*deskPrice;
    
    //计算管总长度sum
    //计算卡扣价格snap
    // if(deskLong <= 120){
    //     var sum = (deskTall * 4) + (deskLong * 2) + (deskWide * 4);
    //     var snap = 16;
    // }else if(deskLong > 120 && deskLong <= 180){
    //     sum = (deskTall * 4) + (deskLong * 2) + (deskWide * 5);
    //     snap = 24;
    // }else if(deskLong > 180 && deskLong <= 240){
    //     sum = (deskTall * 4) + (deskLong * 3) + (deskWide * 6);
    //     snap = 36;
    // }else{
    //     alert("请联系客户分开制作，收到货组装使用！");
    // }
    // sum= sum * deskPrice / 100;
    //计算快递成本：
    var expressCostdesk = (deskLong * deskWide * deskTall) / 12000 * 3 + 8 ;
    

    //人工成本
    
    // 计算报价：
    var sumP = (oilCB  + expressCostdesk + deskArtificial + 10) / deskProfit;
    // 输出报价
    if (desk == "deskOutPut") {
        document.desk.deskOutPut.value = sumP.toFixed(2);
        // document.form2.gcb.value = expressCost;
    }


}