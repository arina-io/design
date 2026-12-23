$(function(){
$('.toggler').click(function(){
var  we = $(this).attr('data-id');
$(this).find("*").toggleClass('active');
var myBox='#'+'box_'+we;
$(myBox).toggleClass("active");
$(myBox).slideToggle();
$('.toggler').innerHTML = 'Открыть';

var offset = $(myBox).offset();
var offsettop = offset.top-330;
var scrol = $(document).height()- $(document).height()+ offsettop;
$("html,body").animate({"scrollTop":''+scrol+''},"slow");


            });
        });