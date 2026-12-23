

$(document).ready(function() {




var wh=$(window).height();
if (wh<500){
$(".backfix").css("height", "100vh");
$(".masked").css("height", "100vh");
$(".content").css("margin-top", "110vh");
}
});



$( window ).resize(function() {



var wh=$(window).height();
if (wh<500){
$(".backfix").css("height", "100vh");
$(".masked").css("height", "100vh");
$(".content").css("margin-top", "110vh");
}

else {
$(".backfix").css("height", "70vh");
$(".masked").css("height", "70vh");
$(".content").css("margin-top", "70vh");
}
});



$(document).ready(function() {



var wh=$(window).height();
if (wh<500){
$(".backfix").css("height", "100vh");
$(".masked").css("height", "100vh");
$(".content").css("margin-top", "110vh");
}
});



$( window ).resize(function() {


var wh=$(window).height();

var ww=$(window).width();
if (wh<500 && wh<ww){
$(".backfix").css("height", "100vh");
$(".masked").css("height", "100vh");
$(".content").css("margin-top", "110vh");

}

else {
$(".backfix").css("height", "70vh");
$(".masked").css("height", "70vh");
$(".content").css("margin-top", "70vh");
}
});



$(window).load(function() {


$('.backfix').fadeIn(4000);
 $('.zag').delay(3000);
$('.zag').animate(
  {
    
    bottom: "-=98%"
  },
500);   

$('.zag').animate(
  {
    
    bottom: "+=10%"
  },
500); 



});
