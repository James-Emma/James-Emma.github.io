// JavaScript部分
function regular(){
    var baseLong = document.getElementById("baseLong").value; // 获取第一个字段的值
    var baseWide = document.getElementById("baseWide").value; // 获取第二个字段的值
    var baseTall = document.getElementById("baseTall").value; // 获取第三个字段的值
    //设置任意长度都可以选定图片
    if(baseLong>=80){
        baseLong = 80;
    }else if(baseLong == baseWide){
        baseLong = 75; //正方形
    }else{
        baseLong = 70; //长方形
    }
    //设置任意宽度都可以选定图片
    if(15 < baseWide && baseWide  <= 20){
        baseWide = 20;
    }else if(20 < baseWide && baseWide <= 30){
        baseWide = 30;
    }else if(30 < baseWide && baseWide<= 40){
        baseWide = 40;
    }else if(40 < baseWide && baseWide<= 50){
        baseWide = 50;
    }else if(50 < baseWide && baseWide<= 60){
        baseWide = 60;
    }else if(60 < baseWide && baseWide<= 70){
        baseWide = 70;
    }else if(70 < baseWide && baseWide<= 80){
        baseWide = 80;
    }else if(80 < baseWide && baseWide<= 90){
        baseWide = 90;
    }else if(90 < baseWide && baseWide<= 100){
        baseWide = 100;
    }
    {
        //设置任意高度都可以选定图片
        if(baseTall>=15){
            baseTall = 15;
        }else{
            baseTall = 10;
        }
    }
    //定义图片路径名称：变量： combinedField
    var combinedField = baseLong + "-" + baseWide + "-" + baseTall; // 将三个字段合并为一个字段
    //将变量组成图片路径 ： 变量：imageUrl
    var imageUrl = "./Image/base/" + combinedField + ".png"; // 根据合并后的字段构建图片URL
    //生成包含路径的图片
    var imgElement = "<img style='height: 266.66px;width: 400px;' class='imgList' src='"+ imageUrl + "' alt='暂无示例图片,需手动绘制'>";// 创建包含图片URL的img元素
    //输出图片
    document.getElementById("imageContainer").innerHTML = imgElement; // 在页面上展示图片
}