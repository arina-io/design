$(document).ready(function() {



var dat=$('body').data('id');
var datnext = dat-1;
var datprev = dat+1;

if(dat==29){
$( ".butprev" ).css('opacity', '0.2'); 
$( ".butprev > span" ).css('opacity', '0'); 
}

if(dat==1){
$( ".butnext" ).css('opacity', '0.2'); 
$( ".butnext > span" ).css('opacity', '0'); 
}


$( ".butnext" ).click(function() {
if(datnext>=1){
window.location='design-'+datnext+'.html';
}
});

$( ".butprev" ).click(function() {
if(datprev<=29){
window.location='design-'+datprev+'.html';
}
});

});
