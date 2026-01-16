var doRandom = false;
var duration = 5000; 
var firstImage = 1;
var ImageCount = 8;
var Timer;
var slides = new Array ();
var maxHeight =0;

$( document ).ready(function() {

	for (i = firstImage; i <=ImageCount; i++) {
	}

$('img', $('#slideShow')).each(function () {
});




initSlideShow ("slideShow");



});


function initSlideShow (containerID){
$( "#nextSlide" ).click (nextSlide);
$( "#previousSlide" ).click (previousSlide);
	var i = 0;

	$('img', $('#'+ containerID)).each(function () {
		slides[i] = $(this);
		i++;
		$(this).on('load', handleImgLoad);

		if ($(this).height() > maxHeight){
			maxHeight =$(this).height();
		}

	});
	updateMaxHeight (containerID);
	updateSlideShow (0, slides.length - 1);
}

function updateMaxHeight (containerID){
	var maxHeight =0;
	$('img', $('#'+ containerID)).each(function () {
		if ($(this).height() > maxHeight){
			maxHeight =$(this).height();
		}

	});

  $( "#" + containerID).css ("height", maxHeight + "px");


}


function handleImgLoad (){
	console.log ("handleImgLoad: " + $(this).attr("id") + ":" +  $(this).height());
	updateMaxHeight ("slideShow");

}

$( window ).resize(function() {
updateMaxHeight ("slideShow");
});



function updateSlideShow (slideNumber, previous){
	console.log ("parameters: " +  slideNumber + ":" + previous);
console.log (slides [slideNumber]);
slides [slideNumber].css ("opacity", 1);
slides [previous].css ("opacity", 0);



console.log ("hieght: " + $( "#slide"+ slideNumber ).height() );



    console.log ("updateSlideShow: " +slideNumber + ":" + previous );
	previous = slideNumber;
  if (doRandom){
	slideNumber = Math.floor((Math.random() * ImageCount) + firstImage);
  }else{

    if (slideNumber == slides.length - 1){
      slideNumber = firstImage;
    }else{
      slideNumber ++;
    }

  }
    Timer = setTimeout (updateSlideShow, duration, slideNumber, previous);
}


function nextSlide (){
	alert ("you clicked next slide");
}

function previousSlide (){
	alert ("you clicked previous slide");
}
