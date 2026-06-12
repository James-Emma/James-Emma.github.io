// JavaScript部分
function mobileImg(){
    var MobileLong = document.getElementById("MobileLong").value; // 获取第一个字段的值
    var MobileWide = document.getElementById("MobileWide").value; // 获取第二个字段的值
    // var baseTall = document.getElementById("baseTall").value; // 获取第三个字段的值
    //设置任意长度都可以选定图片
    if(MobileLong>=80){
        MobileLong = 80;
    }else if(MobileLong == MobileWide){
        MobileLong = 40 ;
    }else{
        MobileLong = 60;
    }
    //设置任意宽度都可以选定图片
    if(15 < MobileWide && MobileWide  <= 20){
        MobileWide = 20;
    }else if(20 < MobileWide && MobileWide <= 30){
        MobileWide = 30;
    }else if(30 < MobileWide && MobileWide<= 40){
        MobileWide = 40;
    }else if(40 < MobileWide && MobileWide<= 50){
        MobileWide = 50;
    }else if(50 < MobileWide && MobileWide<= 60){
        MobileWide = 60;
    }else if(60 < MobileWide && MobileWide<= 70){
        MobileWide = 70;
    }else if(70 < MobileWide && MobileWide<= 80){
        MobileWide = 80;
    }else if(80 < MobileWide && MobileWide<= 90){
        MobileWide = 90;
    }else if(90 < MobileWide && MobileWide<= 100){
        MobileWide = 100;
    }
    {
    //     //设置任意高度都可以选定图片
    //     if(baseTall>=15){
    //         baseTall = 15;
    //     }else{
    //         baseTall = 10;
    //     }
    }
    //定义图片路径名称：变量： combinedField
    var combinedField = MobileLong + "-" + MobileWide; // 将三个字段合并为一个字段
    //将变量组成图片路径 ： 变量：imageUrl
    var imageUrl = "./Image/mobile/" + combinedField + ".png"; // 根据合并后的字段构建图片URL
    //生成包含路径的图片
    var imgElement = "<img style='height: 266.66px;width: 400px;' class='imgList' src='"+ imageUrl + "' alt='暂无示例图片，需手动绘制'>";// 创建包含图片URL的img元素
    //输出图片
    document.getElementById("mobileImg").innerHTML = imgElement; // 在页面上展示图片
}