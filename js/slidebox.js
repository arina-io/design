jQuery(document).ready(function($) {  
$('.cervices').click(function(){

$('#slidebag').fadeIn(1000);
$('#slidebox').delay(500);
$('#slidebox').animate({'left':'0'},500);
$('.close1').delay(1000);
$('.close1').fadeOut(1000);
$('.close2').delay(1000);
$('.close2').fadeIn(1000);    
    });
    $('#slidebox .close').bind('click',function(){


$(this).parent().animate({'left':'-100%'},500);
$('#slidebag').delay(500);    
$('#slidebag').fadeOut(1000);
$('.close2').delay(1000);
$('.close1').delay(1000);
$('.close1').fadeIn(1000);
$('.close2').fadeOut(1000);
});


var slidheight = $("#slid").height();
if (slidheight+200>$(window).height()){

$("#slidebox").css("position", "absolute");
$("#slidebox").css("top", "0px");
$("#slid").css("position", "relative");
$("#slid").css("top", "100px");
$("#slid").css("transform", "translateY(0%)");
$("#slidebox").height(slidheight*2);
}





});



$( window ).resize(function() {

var slidheight = $("#slid").height();
if (slidheight+200>$(window).height()){

$("#slidebox").css("position", "absolute");
$("#slidebox").css("top", "0px");
$("#slid").css("position", "relative");
$("#slid").css("top", "100px");
$("#slid").css("transform", "translateY(0%)");
$("#slidebox").height(slidheight*2);
}

    else {

$("#slidebox").css("position", "fixed");
$("#slidebox").css("bottom", "0px");
$("#slid").css("position", "absolute");
$("#slid").css("top", "50%");
$("#slid").css("transform", "translateY(-50%)");
$("#slidebox").css("height", "100%");
}

});



jQuery(document).ready(function($) {  
$('.self').click(function(){

$('#slidebag').fadeIn(1000);
$('#slidebox_self').delay(500);
$('#slidebox_self').animate({'left':'0'},500);
 
$('.close1').delay(1000);
$('.close1').fadeOut(1000);
$('.close2').delay(1000);
$('.close2').fadeIn(1000);    
    });
    $('#slidebox_self .close').bind('click',function(){


$(this).parent().animate({'left':'-100%'},500);
$('#slidebag').delay(500);    
$('#slidebag').fadeOut(1000);
$('.close2').delay(1000);
$('.close1').delay(1000);
$('.close1').fadeIn(1000);
$('.close2').fadeOut(1000);
});


var slidheight = $("#slid_self").height();
if (slidheight+200>$(window).height()){

$("#slidebox_self").css("position", "absolute");
$("#slidebox_self").css("top", "0px");
$("#slid_self").css("position", "relative");
$("#slid_self").css("top", "100px");
$("#slid_self").css("transform", "translateY(0%)");
$("#slidebox_self").height(slidheight*2);
}

});



$( window ).resize(function() {
var slidheight = $("#slid_self").height();
if (slidheight+200>$(window).height()){

$("#slidebox_self").css("position", "absolute");
$("#slidebox_self").css("top", "0px");
$("#slid_self").css("position", "relative");
$("#slid_self").css("top", "100px");
$("#slid_self").css("transform", "translateY(0%)");
$("#slidebox_self").height(slidheight*2);
}

    else {

$("#slidebox_self").css("position", "fixed");
$("#slidebox_self").css("bottom", "0px");
$("#slid_self").css("position", "absolute");
$("#slid_self").css("top", "50%");
$("#slid_self").css("transform", "translateY(-50%)");
$("#slidebox_self").css("height", "100%");
}
});


jQuery(document).ready(function($) {  
$('.contact').click(function(){

$('#slidebag').fadeIn(1000);
$('#slidebox_contact').delay(500);
$('#slidebox_contact').animate({'left':'0'},500);
$('.close1').delay(1000);
$('.close1').fadeOut(1000);
$('.close2').delay(1000);
$('.close2').fadeIn(1000);    
    });
    $('#slidebox_contact .close').bind('click',function(){


$(this).parent().animate({'left':'-100%'},500);
$('#slidebag').delay(500);    
$('#slidebag').fadeOut(1000);
$('.close2').delay(1000);
$('.close1').delay(1000);
$('.close1').fadeIn(1000);
$('.close2').fadeOut(1000);
});


var slidheight = $("#slid_contact").height();
if (slidheight+200>$(window).height()){

$("#slidebox_contact").css("position", "absolute");
$("#slidebox_contact").css("top", "0px");
$("#slid_contact").css("position", "relative");
$("#slid_contact").css("top", "100px");
$("#slid_contact").css("transform", "translateY(0%)");
$("#slidebox_contact").height(slidheight*2);
}
});



$( window ).resize(function() {

var slidheight = $("#slid_contact").height();
if (slidheight+200>$(window).height()){

$("#slidebox_contact").css("position", "absolute");
$("#slidebox_contact").css("top", "0px");
$("#slid_contact").css("position", "relative");
$("#slid_contact").css("top", "100px");
$("#slid_contact").css("transform", "translateY(0%)");
$("#slidebox_contact").height(slidheight*2);
}

    else {

$("#slidebox_contact").css("position", "fixed");
$("#slidebox_contact").css("bottom", "0px");
$("#slid_contact").css("position", "absolute");
$("#slid_contact").css("top", "50%");
$("#slid_contact").css("transform", "translateY(-50%)");
$("#slidebox_contact").css("height", "100%");
}
});